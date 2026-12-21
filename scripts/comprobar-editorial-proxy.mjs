import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createServer } from 'node:net';
import { get } from 'node:http';
import { once } from 'node:events';
import { randomBytes } from 'node:crypto';
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { Store } from '../editorial/store.mjs';
import { createApp } from '../editorial/server.mjs';

// Reproduce dos despliegues distintos: la web actual y un backend con HTML viejo.
// Solo se usan una cuenta y una SQLite efímeras; no hay publicador ni proveedores.
const exec = promisify(execFile);
const temporary = await mkdtemp(join(tmpdir(), 'eudemonia-editorial-proxy-'));
const container = `eudemonia-editorial-test-${randomBytes(6).toString('hex')}`;
const store = new Store(':memory:');
const password = randomBytes(24).toString('hex');
store.addUser('proxy@example.test', 'Prueba de proxy', password);
let backend;
try {
  const reservation = createServer().listen(0, '127.0.0.1');
  await once(reservation, 'listening');
  const port = reservation.address().port;
  await new Promise(done => reservation.close(done));
  const origin = `http://127.0.0.1:${port}`;
  const oldBuild = join(temporary, 'old-build');
  await mkdir(join(oldBuild, 'admin'), { recursive: true });
  await writeFile(join(oldBuild, 'admin/index.html'), '<html>Panel antiguo<link rel="stylesheet" href="/_astro/retirado.css"></html>');
  backend = createApp({ store, origin, staticDir: oldBuild });
  backend.listen(0, '127.0.0.1');
  await once(backend, 'listening');

  // Se conserva la configuración de producción y solo se adaptan puertos/rutas.
  const source = await readFile(process.env.EDITORIAL_NGINX_CONFIG ?? 'nginx.conf', 'utf8');
  const config = source
    .replace('listen 80;', `listen 127.0.0.1:${port};`)
    .replace('http://editorial:4322', `http://127.0.0.1:${backend.address().port}`);
  const configPath = join(temporary, 'default.conf');
  await writeFile(configPath, config);
  await exec('docker', ['run', '--detach', '--rm', '--pull=never', '--name', container, '--network', 'host',
    '--mount', `type=bind,src=${configPath},dst=/etc/nginx/conf.d/default.conf,readonly`,
    '--mount', `type=bind,src=${resolve('dist')},dst=/usr/share/nginx/html,readonly`,
    process.env.EDITORIAL_NGINX_IMAGE ?? 'nginx:alpine']);
  const request = (path, options = {}) => fetch(`${origin}${path}`, { ...options, signal: AbortSignal.timeout(5000) });
  let ready = false;
  for (let attempt = 0; attempt < 50; attempt++) {
    try { if ((await request('/')).ok) { ready = true; break; } } catch {}
    await sleep(100);
  }
  assert.ok(ready, 'Nginx no arrancó');

  // El índice interno de nginx debe resolver la venta y gracias sin volver a redirigir.
  for (const path of ['/creatuvida/', '/creatuvida/gracias-ctv/']) {
    const query = '?utm_source=prueba&x=a%2Bb';
    const short = await request(path.slice(0, -1) + query, { redirect: 'manual' });
    assert.equal(short.status, 301);
    assert.equal(short.headers.get('location'), path + query);
    for (const suffix of ['', 'index.html']) {
      const response = await request(path + suffix + query, { redirect: 'manual' });
      assert.equal(response.status, 200, path + suffix);
      assert.equal(await response.text(), await readFile(resolve('dist' + path + 'index.html'), 'utf8'));
    }
  }

  for (const path of ['/admin/', '/admin/vista-previa/']) {
    const response = await request(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('cache-control'), /\bno-store\b/);
    assert.match(response.headers.get('x-robots-tag'), /noindex, nofollow/);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.match(response.headers.get('content-security-policy'), /frame-ancestors 'self'/);
    const html = await response.text();
    assert.equal(html, await readFile(resolve(`dist${path}index.html`), 'utf8'), `${path} debe proceder del build web vigente`);
    const assets = [...html.matchAll(/(?:href|src)="(\/_astro\/[^"#]+)"/g)].map(match => match[1]);
    assert.ok(assets.length > 0);
    for (const asset of assets) {
      const resource = await request(asset);
      assert.equal(resource.status, 200, `Recurso del panel: ${asset}`);
      assert.match(resource.headers.get('content-type'), /css|javascript/, asset);
      await resource.arrayBuffer();
    }
  }
  // node:http conserva el Host explícito; fetch/Undici lo sustituye por la URL.
  const redirect = await new Promise((resolve, reject) => {
    get(`${origin}/admin/`, { headers: { Host: 'www.eudemonia.es' }, timeout: 5000 }, response => {
      response.resume(); resolve({ status: response.statusCode, location: response.headers.location });
    }).on('error', reject).on('timeout', function () { this.destroy(new Error('Timeout del redirect')); });
  });
  assert.equal(redirect.status, 308);
  assert.equal(redirect.location, 'https://eudemonia.es/admin/');
  assert.equal((await request('/admin/api/session')).status, 401);
  const login = await request('/admin/api/login', { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'proxy@example.test', password }) });
  assert.equal(login.status, 200);
  const cookie = login.headers.get('set-cookie');
  assert.match(cookie, /Path=\/admin\/; HttpOnly; SameSite=Strict; Max-Age=43200; Secure/);
  const session = await login.json();
  assert.equal(session.publishingEnabled, false);
  const headers = { Cookie: cookie.split(';')[0] };
  assert.equal((await request('/admin/api/session', { headers })).status, 200);
  assert.deepEqual((await (await request('/admin/api/entries', { headers })).json()).entries, []);
  assert.equal((await request('/admin/api/logout', { method: 'POST', headers: { ...headers, Origin: origin, 'X-CSRF-Token': session.csrf } })).status, 200);
  assert.equal((await request('/admin/api/session', { headers })).status, 401);

  await new Promise(done => backend.close(done));
  assert.equal((await request('/admin/')).status, 200, 'La interfaz sigue disponible si la API se detiene');
  assert.equal((await request('/')).status, 200, 'La web pública sigue disponible si la API se detiene');
  assert.equal((await request('/')).headers.get('x-robots-tag'), null);
  console.log('Nginx comprobado: panel y recursos del mismo build, vista previa, cabeceras, login/logout y API privada; backend obsoleto o detenido sin romper la interfaz.');
} finally {
  await exec('docker', ['rm', '--force', container]).catch(() => {});
  if (backend?.listening) await new Promise(done => backend.close(done));
  store.close();
  await rm(temporary, { recursive: true, force: true });
}
