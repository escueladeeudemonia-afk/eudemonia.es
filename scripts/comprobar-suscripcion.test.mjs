import test from "node:test";
import assert from "node:assert/strict";
import { comprobarSuscripcion } from "./comprobar-suscripcion.mjs";
const home = '<a href="/epistolas/#suscribirse">Recibir las epístolas</a>';
const epistolas = `<section id="suscribirse" class="scroll-mt-24"><p>Una carta al mes, para leer con calma. Gratis, y te puedes ir cuando quieras.</p><iframe src="https://newsletter.eudemonia.es/embed" title="Suscripción a Eudemonía"></iframe><a href="https://newsletter.eudemonia.es/subscribe">Abrir en Substack</a><a href="/privacidad/">Privacidad</a></section>`;
test("mantiene el formulario oficial de la Escuela y la salida alternativa", () => {
  assert.doesNotThrow(() => comprobarSuscripcion({home,epistolas}));
  for (const value of ['https://newsletter.eudemonia.es/embed','https://newsletter.eudemonia.es/subscribe','title="Suscripción a Eudemonía"','/privacidad/']) {
    assert.throws(() => comprobarSuscripcion({home,epistolas:epistolas.replace(value,'otro')}));
  }
});
test("rechaza el formulario anterior y conserva las anclas sin duplicados", () => {
  assert.throws(() => comprobarSuscripcion({home,epistolas:epistolas.replace('</section>','mailerlite.com</section>')}));
  assert.throws(() => comprobarSuscripcion({home,epistolas:epistolas+'<div id="suscribirse"></div>'}));
  assert.throws(() => comprobarSuscripcion({home:home.replace('/#','#'),epistolas}));
});
