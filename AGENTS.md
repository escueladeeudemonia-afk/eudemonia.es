# eudemonia.es — web de la Fundación Eudemonía

Web institucional de la Fundación Eudemonía (Astro 5 SSG + Tailwind 4, Docker/nginx en Coolify): corporativa, podcast, epístolas, landings de captación y venta del programa CreaTuVida.

**Estado:** activo · **Tipo:** cliente (código) · **Repo:** `escueladeeudemonia-afk/eudemonia.es` (organización del cliente; excepción documentada al estándar `Soyfranlledo/*`)

> Este `AGENTS.md` se reconstruyó el 2026-09-29 a partir de la versión que solo existía en la rama sin fusionar `codex/documenta-sesiones-septiembre` (14/25-sep). Fuente única de verdad para agentes; el `README.md` es la versión corta para humanos — si hay conflicto, manda este archivo y el código.

## Panel editorial — despliegue del 26-nov-2026

Fran encarga `/admin/` con login, epístolas, podcasts y formato normalizado al pegar. PR #99 autorizada y fusionada (`0acfa9b`); `/admin/` ya está desplegado con cuentas reales de Toñi y Fran en 1Password/EDE, login y vista previa comprobados. La web sigue estática; `editorial/server.mjs` aporta API privada, SQLite persistente y programador común. `EpistolaArticle.astro` y `PodcastArticle.astro` se comparten con la vista previa. No guardar borradores, sesiones ni claves en `public/`, Git o localStorage. `.editorial/` está excluido de Git y Docker.

Publicación automática todavía apagada: falta la credencial dedicada de GitHub. La petición anterior de actualizar la contraseña de «Negocio → GitHub» fue incorrecta y se retiró; el acceso indica inicio mediante Google. La autorización de producción ya existe. Backend privado `eudemonia-editorial` con volumen `/data`, alias `editorial`, HEALTHCHECK nativo y copia diaria activa. Las credenciales de cuentas están en 1Password/EDE. No copiar la credencial personal de `gh` al servicio ni declarar terminado el circuito hasta verificar publicación real. El publicador exige una PR de un solo contenido, SHA y CI antes del merge; conserva los programadores ya activos. Prueba de navegador sin proveedores: `scripts/comprobar-editorial-navegador.mjs`. [Implementación, pruebas y despliegue](docs/2026-11-26-panel-editorial.md).

**Corrección de estilos, 1-dic:** nginx sirve `/admin/` y `/admin/vista-previa/` desde el mismo build que sus recursos `/_astro/`; deriva únicamente `/admin/api/` al backend. No volver a servir el HTML del panel desde el backend fijado a otra versión: los despliegues públicos retiran CSS con hashes anteriores y el panel pierde la marca. Mantener CSP, no-store, noindex y redirección de www. Los cambios de contrato API sí requieren coordinación con el backend. Regresión con nginx real: `scripts/comprobar-editorial-proxy.mjs`, incluido en CI; prueba backend antiguo y detenido sin publicaciones. [Diagnóstico y verificación](docs/2026-12-01-panel-estilos.md).

**Activación del botón, 1-dic:** Fran reclama «Publicar ahora». La API mantiene `publishingEnabled=false`, un borrador y cero trabajos pendientes. **Corrección del diagnóstico:** «Negocio → GitHub» dice «Inicia sesión con Google» en `username`; el intento anterior usó erróneamente ese texto como usuario y no demuestra una contraseña incorrecta. No pedir cambiarla por esa prueba. `gh` confirma la cuenta Soyfranlledo y acceso push al repo; falta autenticación web correcta para preparar una credencial dedicada. «EDE → Coolify Eudemonía» sí rechaza el acceso con su email en el formulario nativo. No habilitar solo la UI ni usar el token personal de `gh` como secreto del servicio. Autorización de activación existente; acceso operativo pendiente. [Evidencia y continuación](docs/2026-12-01-activacion-publicador.md).

**Episodio 68, 1-dic:** publicado por orden expresa de Fran mediante PR #105 (`31148e3`), verificado en producción a las 17:01 de Madrid. Se conserva exactamente el borrador v10. El panel todavía lo muestra como borrador: antes de activar el publicador, reconciliar la entrada `1fce2beb-84cb-4287-ad5a-1acd2f0b2b38` con esta publicación; no duplicarla. [Evidencia y continuación](docs/publicacion-episodio-68.md).

**Continuación del admin, 1-dic:** acceso de consola al servidor recuperado con las credenciales existentes; no se instaló SSH ni se cambió la configuración. Google requiere confirmación en el iPhone para el acceso GitHub. La revisión automática rechazó el token temporal de Coolify para configurar/desplegar: se pidió autorización concreta para una credencial limitada al backend, por una hora y revocada al terminar. Pendiente de respuesta; no saltarse el rechazo ni afirmar que el botón está activo. [Plan exacto y bloqueo](docs/2026-12-01-activacion-publicador.md).

## Qué es y para qué

Web de la **Fundación Eudemonía** (nombre legal: *Fundación Escuela de Eudemonía*), publicada en **https://eudemonia.es**. La fundación se dedica al desarrollo del liderazgo en organizaciones con propósito y al autoliderazgo personal ("vivir una buena vida"), combinando filosofía práctica (estoicismo), ciencia y experiencia real. La figura central del contenido es **Pablo Tovar** (autor de las epístolas, presentador del podcast y autor del libro *Coaching para líderes cotidianos*). Pablo es quien decide; Toñi entrega textos del podcast. Fran forma parte del equipo de la fundación (aparece en `public/equipo/`) y mantiene técnicamente el repo; el contenido editorial es de Pablo.

- **Migración progresiva desde escueladeeudemonia.com** (WordPress). Hay 66 episodios de podcast (ep0 + #1–#65) y 23 epístolas; #62–#65 se publicaron directamente en Astro; algunas piezas y assets siguen en el `.com`.
- **Embudo de captación:** landings con regalo (libro en `/libro`, audio de estoicismo en `/estoicismo`) que suscriben a la newsletter vía formularios MailerLite, y la página de venta del programa **CreaTuVida** (`/creatuvida`) con enlaces de pago de Stripe de la Fundación.
- **Cuestionario de vida Eudemónica ("Eude-Score"):** `/test/` es una landing propia con Tally `A7veYN` embebido (11-sep, PR #17; marco adaptado en PR #18). Apoyo: `/gracias-test/` e `/interpretacion-test/`.
- **Módulo de descanso** (`/descanso`) con 4 tests psicoeducativos autoevaluables: cronotipo (MEQ/rMEQ), calidad del sueño (PSQI), somnolencia diurna (Epworth) e insomnio (Escala de Atenas). Es orientación psicoeducativa, NO diagnóstico médico — mantener siempre ese disclaimer.
- **Google for Nonprofits / Ad Grants:** el sitio se preparó para esa revisión. El 28-sep-2026 se publicó el destino de los ingresos en las páginas con precio (PR #30, a petición de la agencia AboveX). A esa fecha no consta aprobación ni ID de Ads. El plan operativo vive en el repo «Escuela de Eudemonía» (`docs/plan-ad-grants.md`, tareas EDE-*). Cuidado con tocar páginas legales, de transparencia y de precios.

Pendientes → `ESTADO.md` (prefijo EUW).

**MailerLite, 6-nov:** PR #74 sigue en borrador y pendiente del corte operativo;
incorpora `main` publicado `50845f3`. Se repara el fallo de arranque Chromium de
su último CI del 31-oct: `--no-sandbox` solo con `GITHUB_ACTIONS=true`; en el VPS
conservar sandbox e intercepción de todos los envíos. Check, 52 pruebas, build,
smoke y las tres pruebas de navegador pasan localmente. La cuenta nueva 2756175
muestra Fundación Escuela de Eudemonía y conserva los 14 flujos apagados.
Continuidad y condiciones de publicación: `docs/2026-10-31-mailerlite-nuevo.md`.

## Mapa del proyecto

**Stack:** Astro 5 (SSG puro, sin SSR), Tailwind CSS v4 (vía `@tailwindcss/vite`, tokens en CSS con `@theme`), TypeScript, `@fontsource/poppins`, `@astrojs/sitemap`, `@astrojs/rss`, `yaml`. Sin framework JS de UI; la única interactividad es JS vanilla.

```
astro.config.mjs        ← site, trailingSlash "always", build format "directory",
                          redirects de compatibilidad (epístola #21, /equipo, borrador de CreaTuVida…),
                          integración sitemap (con exclusiones de borradores)
Dockerfile              ← multi-stage: node:22-alpine (build) → nginx:alpine (serve)
nginx.conf              ← producción: gzip, caché inmutable de /_astro/, HTML revalidado
                          (no-cache, PR #29), feed RSS con caché corta, try_files, error_page 404
src/
  layouts/Base.astro    ← layout maestro: SEO (canonical, OG, Twitter, JSON-LD Organization),
                          verificación de Search Console, Header + Footer, CookieConsent.
                          TODAS las páginas lo usan
  data/
    navegacion.ts       ← menú agrupado compartido por Header y Footer (PR #28): La Fundación,
                          Programas, Contenido, Empieza
    creatuvida.yaml     ← TODO el copy de CreaTuVida + bloque `financiacion` + `enlaces` (Stripe)
  components/
    Header.astro / Footer.astro ← leen src/data/navegacion.ts; Footer con legales
    MailerLiteForm.astro← formulario de suscripción de MailerLite (ver Convenciones)
    CookieConsent.astro ← banner y medición GA4 (Consent Mode v2), inyectado desde Base.astro
    DestinoIngresos.astro ← explicación del destino de los ingresos (detalle/resumen; 28-sep)
  content/
    config.ts           ← content collections "episodes" y "epistolas" (esquemas Zod)
    episodes/           ← 66 .md, ep0…ep65
    epistolas/          ← 23 .md, cartas/artículos de Pablo Tovar y mentores invitados
  pages/
    index.astro, fundacion.astro, organizaciones.astro, la-escuela.astro, participa.astro,
    transparencia.astro, aviso-legal.astro, privacidad.astro, cookies.astro
    podcast/index.astro, podcast/[slug].astro (Simplecast + JSON-LD PodcastEpisode), podcast/feed.xml.ts
    epistolas/index.astro, epistolas/[slug].astro (JSON-LD Article)
    libro.astro         ← landing lead magnet: libro de Pablo Tovar (MailerLite)
    estoicismo.astro    ← landing lead magnet: audio de estoicismo (MailerLite)
    creatuvida.astro    ← página de venta CreaTuVida; lee src/data/creatuvida.yaml
    home-provisional.astro ← propuesta de home pendiente de Pablo, no listada
    test.astro          ← landing Eude-Score con Tally embebido
    gracias-test.astro (noindex), interpretacion-test.astro (tramos del Eude-Score)
    descanso.astro      ← panel/selector de los 4 tests de descanso
    descanso/[test].astro ← los 4 tests dentro de Base (cookies + GA4)
    404.astro           ← error personalizado de nginx, con noindex
    gracias.astro       ← gracias post-suscripción newsletter
  styles/global.css     ← tokens de marca (@theme) + jerarquía tipográfica base
public/
  brand/                ← logo.svg, isotipo.svg, firma-eudemonia.png
  equipo/               ← retratos .webp (Pablo Tovar, Fran Lledó, Javier Llansó, Toni Fernández)
  libro/                ← portada del libro .webp
  estoicismo/           ← vídeo y póster locales (copiados del .com; vídeo de 25 MB)
  og-default.jpg        ← imagen social de 1200 × 630; usa el isotipo original
  legales/              ← estatutos-fundacion-eudemonia.pdf
  descanso/             ← motores y datos JS estáticos: quiz-engine.js (motor Likert
                          genérico), psqi-engine.js (Pittsburgh), quiz.css y tests/*.js
  cronotipo/index.html  ← redirección legacy → /descanso/cronotipo/ (mantener)
  robots.txt, favicon.svg
docs/
  2026-09-28-destino-ingresos.md ← cambio pedido por AboveX (PR #30) y su validación
  publicacion-episodio-63.md     ← publicación del #63 y retirada de la programación automática
  publicacion-episodio-64.md     ← publicación verificada del #64 y respaldo local
  publicacion-episodio-65.md     ← publicación del #65 a las 00:30 mediante el VPS y retirada del calendario
ESTADO.md               ← pendientes para el Project Manager
README.md               ← versión corta para humanos
```

No se tocan ni se leen a fondo: `node_modules/`, `dist/` (build), `.astro/` (caché), `_archive/` (archivos locales no publicados, ignorado).

**Ramas remotas (2026-10-01):** se retiraron 34 ramas ya fusionadas. Siguen `main`, la PR abierta de precios de octubre (`codex/precios-creatuvida-octubre`) y la rama histórica no fusionada `codex/documenta-sesiones-septiembre`. No borrar las dos últimas por la limpieza general.

## Cómo se trabaja

```bash
npm install         # instalar dependencias
npm run dev         # servidor de desarrollo → http://localhost:4321
npm run build       # build de producción → ./dist/
npm run preview     # previsualizar el build
npm run check       # astro check (type-check + validación)
npm test            # pruebas de los scripts de publicación
npm run smoke       # tras build: recursos, descanso, RSS y reproductores
```

La PR ejecuta `check`, `test`, `build` y `smoke` con GitHub Actions (`.github/workflows/validar-pr.yml`). Localmente deben pasar los cuatro comandos antes de fusionar.

**Deploy:** VPS Hetzner con **Coolify**. Cada merge a `main` dispara build y deploy automáticos con el `Dockerfile` (build de Astro + `dist/` servido por nginx con `nginx.conf`). No hay paso manual.

**Flujo git (regla del cliente):** remoto `https://github.com/escueladeeudemonia-afk/eudemonia.es`. Rama de producción `main`. **No se hace push directo a `main`**: rama `feat/...` o `fix/...` (o la que cree la herramienta) → PR → revisión → merge → deploy automático. Commits tipo conventional commits en español (`feat(podcast): ...`, `fix(brand): ...`, `[docs] ...`).

### Publicación editorial

- **WordPress no sincroniza nuevas piezas con Astro.** La Epístola #21 (WP `6708`) devolvió 404 porque la redirección apuntaba a un destino aún inexistente; se publicó aquí con guiones y 301 de compatibilidad para `_` (cambiar el slug interno de WP: EUW-008).
- Toñi/Pablo entregan el texto definitivo; Fran incorpora el Markdown, verifica `check`/`build`, tramita PR y despliegue y comprueba la URL final antes de entregarla para el aviso. Conservar slugs ya compartidos, metadatos y `simplecastId` cuando se revisa solo el texto. Procedimiento ampliado: `migracion/podcast/README.md` del repo «Escuela de Eudemonía».
- El #62 se publicó el 31-ago (índice/RSS/reproductor comprobados); el 1-sep se aplicó el DOCX revisado sin cambiar URL, título, fecha, número ni reproductor. El #63 se publicó el 15-sep (PR #19) con merge manual: la programación automática por GitHub Actions no se disparó y se retiró (`docs/publicacion-episodio-63.md`). **Antes de confiar otra publicación a un calendario, validar un disparo programado real y preparar recuperación y aviso independientes.**
- El #64 se publicó el 1-oct mediante respaldo local `launchd` tras fallar de nuevo los disparos programados de GitHub (`docs/publicacion-episodio-64.md`).
- El #65 se publicó el 15-oct mediante `systemd` en el VPS: merge a las 00:30:04 y verificación completa a las 00:30:35 de Madrid. GitHub registró sus disparos a las 02:31 y 02:48; mantener un disparador independiente para próximas publicaciones (`docs/publicacion-episodio-65.md`).

## Reglas y límites

- **Producción:** un merge roto a `main` tumba eudemonia.es (deploy automático). Siempre PR y `check` + `build` antes.
- **Excepción al paso (3) del protocolo de sesión:** el cliente no admite push directo a `main`. Commitea en una rama y abre PR; `main` solo recibe merges.
- **No se toca sin confirmación explícita:** los **payment links de Stripe** de CreaTuVida (`enlaces.reservar_particulares` / `enlaces.reservar_empresas` en `src/data/creatuvida.yaml`; desde el 25-sep son los de la Fundación, PR #27); los textos de `/interpretacion-test` (tramos 25–30, 19–24, 13–18…: **copy de negocio aprobado**); el contenido editorial de episodios/epístolas (material de Pablo Tovar: solo erratas evidentes); páginas legales, de transparencia y de precios (revisión de Ad Grants).
- **Logo:** `isotipo.svg` son 7 pilares formando una "E" con un individuo central; hubo commits corrigiendo versiones inventadas. No regenerarlo ni "mejorarlo" con IA.
- **Secretos:** la web pública es estática y no usa secretos en el build (solo `import.meta.env.DEV`). El servicio privado editorial recibe sus secretos únicamente en ejecución; nunca incluirlos en el build público. MailerLite, Simplecast, Tally, Stripe, GA4 y Search Console se integran con IDs/URLs públicos embebidos. Las credenciales de APIs (GA4 admin por OAuth, MailerLite EDE) viven en el repo operativo «Escuela de Eudemonía» / 1Password (bóveda «Clientes»), nunca en esta web.
- **`ESTADO.md`:** no toques la columna `Notion` ni la sección «Del PM»; no reutilices IDs; sin secretos.

### Convenciones

- **Conversión de leads GA4 (22-oct-2026, publicada y configurada):** `MailerLiteForm.astro` admite `leadMagnet` (`libro` / `estoicismo` / `epistolas`; los tres publicados). Esos usos emiten `generate_lead` en el callback de éxito de MailerLite; nunca desde `/gracias/` ni al pulsar enviar. Protege frente a callbacks repetidos y espera hasta 1500 ms antes de navegar, incluso con Google bloqueado. Parámetros públicos: `lead_magnet`, `form_id`; nunca email/nombre. Propiedad `548845029`, medición `G-6H8PEESGGG`, evento clave `properties/548845029/keyEvents/16180682117`, conteo `ONCE_PER_EVENT`. OAuth de Analytics guardado en 1Password/EDE, elemento `em6dgxea3mv53p5ercow5l7jjy` («GA4 eudemonia.es — OAuth Analytics»); el OAuth de correo de Negocio no sirve para Analytics. `scripts/comprobar-leads-navegador.mjs` comprueba el build por defecto; con `LEAD_TEST_ORIGIN=https://eudemonia.es` comprueba producción. Ambas modalidades interceptan altas y collect: no generan suscriptores ni conversiones ficticias. Ampliación publicada mediante PR #63 (commit `09e2a22`, merge `492235f`). Producción comprobada con 16 escenarios (tres MailerLite y Tally × cuatro modos de Analytics), con iframe Tally simulado bajo su origen y todos los envíos interceptados; evidencia en `docs/evidencias/ga4-2026-10-22/navegador-produccion-ampliacion.log` y `produccion-ampliacion.json`. La consulta `googleAdsLinks` está vacía: quedan vínculo e importación en Ads y observación del siguiente lead genuino en Data API. Evidencias: `docs/2026-10-22-conversion-leads-ga4.md`.

- **Idioma:** sitio, commits y comentarios en **español**. `lang="es"`, fechas con `Intl.DateTimeFormat("es-ES")`.
- **Páginas:** toda página usa `Base.astro` con `title`, `description` y `canonical` (ruta relativa sin dominio, ej. `"/fundacion"`). Páginas de gracias/confirmación con `noindex={true}`. URLs con barra final (`trailingSlash: "always"`, `build.format: "directory"`): en redirects y canonicals usar la forma con `/` final.
- **Navegación:** el menú se define solo en `src/data/navegacion.ts` (grupos La Fundación, Programas, Contenido, Empieza; desde PR #28 incluye CreaTuVida, Eude-Score, libro y estoicismo). `/descanso` y los borradores no están en el menú a propósito: no añadir páginas sin que lo pida el propietario.
- **Marca** (Manual de Identidad «240205_Manual de Marca Escuela de Eudemonía.pdf»): tokens en `src/styles/global.css` bajo `@theme`, usados como `var(--color-...)` en clases arbitrarias (`text-[var(--color-granate)]`, `bg-[var(--color-papel)]`). **No introducir hex sueltos**; si falta un tono, añadir token. Paleta: granate `#8f023d` (Pantone 208), granate oscuro hover `#6b012e`, marrón `#826d6f`, tinta `#1a1a1a`, cuerpo `#2d2d2d`, papel `#fbfaf7`, papel-soft `#f5f3ee`, secundarios verde `#898e86` / rosa `#c16571` / azul `#7796a2`. **Poppins** en todo (H1 Bold 700, H2 Light 300, cuerpo 400, citas Medium Italic 500i). `.eyebrow` = texto pequeño granate con tracking previo a un titular.
- **Episodios** (`src/content/episodes/`): archivo `epNN-titulo-slug.md` (el slug ES la URL `/podcast/<slug>`). Frontmatter (`src/content/config.ts`): `title`, `description`, `pubDate` obligatorios; opcionales `episodeNumber`, `season`, `duration` ("HH:MM:SS"), `durationSeconds`, `guest`, `guestRole`, `audioUrl`, `simplecastId`, `spotifyEmbedUrl`, `appleUrl`, `youtubeUrl`, `ivooxUrl`, `cover`, `tags`, `draft`. El cuerpo es la descripción larga/transcripción. El reproductor usa `simplecastId` → iframe `https://player.simplecast.com/<id>?dark=false`; una regresión lo eliminó de los 62 episodios y se restauró (PR #7): **no tocar `simplecastId` en lote sin verificar el render**.
- **Epístolas** (`src/content/epistolas/`): nuevas piezas `N-titulo-slug.md` con guiones cuando todavía no exista una URL acordada o enviada. La URL del enlace «Leer en web» del correo tiene prioridad: la #23 conserva exactamente `https://www.eudemonia.es/epistolas/23_dale-oxigeno-a-tu-mente/` como principal, por indicación de Fran el 29-oct. `slug` fija la ruta y `canonicalUrl` permite conservar también el dominio exacto; el índice, canonical, OG y JSON-LD usan ese valor. La ruta con guiones de la #23 redirige al enlace del correo. Hay históricos `N_titulo-slug.md` (#13–#20): no renombrarlos sin decisión y redirecciones. Frontmatter: `title`, `description`, `pubDate`; opcionales `number`, `author` (default "Pablo Tovar"), `canonicalUrl`, `draft`.
- `draft: true` oculta la pieza en producción pero se ve en `npm run dev` (filtro `isDev || !data.draft` en listados y detalle; `!draft` en el RSS).
- **Formularios MailerLite — publicados 6-nov:** PR #74 fusionada (`7afb171`), destino **2756175 Fundación Escuela de Eudemonía**. `src/data/suscripcion.mjs` centraliza `formId` (alta/GA4), `grootId` (DOM/callback) y script oficial; conservar la diferencia de IDs, privacidad y callback sin duplicados. Tres altas/confirmaciones/bienvenidas reales verificadas con alias propios, SPF/DKIM/DMARC y enlaces correctos; prueba de baja y retirada de fichas temporales realizadas. Las diez secuencias vigentes están activas en destino, cuatro históricas siguen pausadas y Classic está pausado. Seis esperas reales preservadas. Operativa común EDE-043: plan/pagador y cancelación Classic pendientes, vigilancia de bajas horaria instalada. Detalles en `docs/2026-10-31-mailerlite-nuevo.md`.
- **Copy de CreaTuVida** (`src/data/creatuvida.yaml`): YAML plano con comentarios por bloque para que lo edite una persona sin tocar código; lo lee `creatuvida.astro` (el borrador `/creatuvida-borrador-9f2c` ya se publicó y redirige a `/creatuvida/`). Se importa en bruto (`?raw`) y se parsea con `yaml`. URLs centralizadas en `enlaces`; en los campos «admite enlaces», mini-markdown: `[texto](@clave)` resuelve contra `enlaces`, `[texto](https://…)` es URL directa, `**negrita**`; el HTML se escapa antes. Si una `@clave` no existe, **el build falla a propósito**. El bloque `financiacion` alimenta `DestinoIngresos.astro`.
- **Módulo de descanso**: `src/pages/descanso/[test].astro` pinta los cuatro tests dentro de `Base.astro` para incluir cabecera, pie, cookies y GA4. Los motores y datos siguen como JS vanilla en `public/descanso/`: `quiz-engine.js` monta `tests/<nombre>.js` (ítems → suma → umbrales → categoría); el PSQI usa `psqi-engine.js`. `quiz.css` se aplica solo al test y no debe alterar la cabecera ni el pie de Astro. Resultados en `localStorage` bajo `eude:descanso:<testId>` para el panel de `/descanso`. Textos `{es, en}` o string. Fuentes científicas citadas en `src/pages/descanso.astro`: mantener atribución y disclaimer no diagnóstico. No cambiar los baremos ni convertir los motores a componentes Astro sin petición expresa.
- **nginx:** `absolute_redirect off` + `port_in_redirect off` (no perder https tras el proxy de Coolify), caché inmutable de `/_astro/`, HTML con `Cache-Control: no-cache` (PR #29), caché corta (5 min) del RSS, `try_files` compatible con el formato directorio. Tocar con cuidado.

## Documentos de referencia

- Pendientes y hechas → `ESTADO.md`.
- Destino de los ingresos / Ad Grants → `docs/2026-09-28-destino-ingresos.md`; plan completo en el repo «Escuela de Eudemonía» (`docs/plan-ad-grants.md`).
- Publicación del #63 y lecciones de la programación → `docs/publicacion-episodio-63.md`.
- Publicación del #64 y verificación → `docs/publicacion-episodio-64.md`.
- Publicación del #65, ejecución real y cierre de la programación → `docs/publicacion-episodio-65.md`.
- Procedimiento de publicación del podcast → repo «Escuela de Eudemonía», `migracion/podcast/README.md`.
- Campaña CreaTuVida (13 correos preparados el 4–5-sep; Docs y Sheet con permiso de Pablo) → repo «Escuela de Eudemonía», `marketing/CreaTuVida/Lanzamiento Octubre 2026/README.md`. Los estados de envío no se deducen de esta web.

### Relación con otros proyectos

- **`~/Projects/Escuela de Eudemonía`** — repo operativo del trabajo de Fran para la escuela (landings WP del `.com`, Ad Grants, podcast, CreaTuVida, credenciales por puntero).
- **escueladeeudemonia.com** — WordPress original; origen de la migración y aún host de algunos assets y páginas (patrocinio, logística de CreaTuVida).
- **MailerLite EDE** — cuenta de la Escuela (la "lista de Pablo"; Classic API v2, identificada en julio como Apolonio Consulting S.L.). No confundir con las cuentas de Cazatarjetas.

## Aprendizajes y trampas

- **Guía del podcast, 9-nov-2026:** Pablo entrega por correo el MD aprobado para `/podcast/empieza-aqui/`. Itinerarios y selección inicial en `src/data/itinerarios-podcast.ts`; botones y tarjetas compartidos. La guía es una página estática indexable, fuera de la colección/RSS. Fuente y publicación en `docs/2026-11-09-podcast-empieza-aqui.md`. El acceso local actualizado de Chromium está en `/opt/ai/playwright/chromium-1243/chrome-linux64/chrome`, con perfil AppArmor para conservar sandbox; no usar el binario antiguo del caché si rechaza userns.

- **Gracias CreaTuVida (4-nov-2026):** `/creatuvida/gracias-ctv/` es la confirmación de compra, con `noindex` y fuera del sitemap; `/gracias/` sigue siendo la confirmación de newsletter. La factura conserva el backend Kadence WP 3431 mediante `factura-ctv`, con nonce actualizado y CORS limitado al formulario; ambas peticiones omiten cookies. No borrar la página 3431 aunque su URL tenga 301. Las pruebas de factura interceptan todos los envíos. «Acceder» permanece apuntando a la raíz del `.com`; `acceso-con-sesion` resuelve allí el 302 al Ágora. Runbook: `docs/2026-11-04-gracias-creatuvida.md` y su informe operativo enlazado.

- **Prueba de leads en Chromium (29-oct-2026):** GA4 puede enviar `/g/collect` a `google-analytics.com` o a `analytics.google.com`, incluidos sus subdominios regionales. `scripts/comprobar-leads-navegador.mjs` debe interceptar ambos y responder 204 localmente: limitarse al primero bloqueaba `region1.analytics.google.com` y hacía fallar la espera de `page_view` en CI. Mantener la intercepción de todos los envíos; no resolverlo permitiendo conversiones de prueba hacia Google.

- **Recursos propios:** `public/og-default.jpg` cubre las tarjetas OG/Twitter y `public/estoicismo/` contiene el vídeo y póster que antes se servían desde el `.com`. El vídeo pesa 25 MB; no subir copias nuevas de más de 50 MB. El enlace de `/interpretacion-test` a CreaTuVida es interno.
- **404:** Astro genera `dist/404.html` y nginx lo sirve como error personalizado. Mantener `noindex` y el código HTTP 404 al modificar `nginx.conf`.
- **Contacto público, 5-nov-2026:** Fran autoriza sustituir todas las apariciones por `contacto@eudemonia.es`, incluidas legales, CTV y factura. No cambiar cuentas de login ni registros históricos por sustitución masiva. Pruebas con envíos interceptados; recepción y continuidad del buzón anterior siguen en EDE-043/EDE-044. Runbook: `docs/2026-11-05-contacto.md`.
- **Epístola #21 en WordPress:** el slug interno de WP `6708` conserva un guion bajo; el 301 hacia la canónica con guiones funciona. `Escuela de Eudemonía/docs/wordpress.md` registra que cambiar el slug que ve Toñi quedó pendiente de confirmación el 31-ago. No modificarlo antes de esa confirmación (EUW-008).
- **`/test/`:** su listener acepta `Tally.FormSubmitted` solo desde `https://tally.so`, el iframe esperado y el formulario `A7veYN`, y dirige a `/gracias-test/`. Ampliación publicada y comprobada en producción el 22-oct (PR #63): emite `generate_lead` (`lead_magnet=test_eudescore`, `form_id=A7veYN`) con el gtag existente antes de navegar; banderas contra evento/navegación duplicados y temporizador independiente de 1500 ms (también `event_timeout`) con salida inmediata sin gtag o si falla. Gracias no emite eventos, ni al recargar; el enlace alternativo externo queda fuera de esta medición. PR #18 quitó `transparentBackground=1` y adaptó el marco al papel; el tema interior de Tally quedó pendiente por autenticación. Falta probar alta en MailerLite EDE y recepción de la interpretación; la prueba con éxito simulado no acredita una conversión genuina recibida en GA4 ni entrega del email. No reintroducir la redirección externa.
- **GA4:** instalado desde el 5-ago, propiedad `548845029`, tag `G-6H8PEESGGG`, banner y Consent Mode v2 avanzado. Search Console del `.es` verificada por prefijo URL desde el 6-ago: mantener su meta de verificación en `Base.astro`. El `.com` tiene acceso delegado. Faltan eventos reales, vínculo Ads y accesos de agencia. Desde el 1-oct los cuatro tests de descanso pasan por el layout de medición.
- **MailerLite:** que existan los embeds de libro/audio no demuestra la entrega de los recursos; el acceso al dashboard y las automatizaciones requieren comprobación específica.
- **Recuperación de epístolas (18-oct-2026):** el acceso local Git y la red mediante ejecución autorizada vuelven a funcionar. La revisión se recupera sobre `feat/epistolas-suscripcion` desde el SHA real de la PR #54. Los cambios de la rama antigua, incluida la sincronización del PM, quedan conservados en el stash «Cambios locales previos y revisión epístolas conservados antes de retomar PR 54 (2026-10-18)». Check, 34 pruebas, build, smoke, nginx real con upstream simulado y GET del origen aprobados. Ya no es necesaria la copia de validación dentro de node_modules. Fran aporta después captura del panel Classic: doble opt-in API/integraciones ON y remitente correcto `contacto@escueladeeudemonia.com`; bloqueo de configuración resuelto, sin prueba de alta/recepción.
- **Remitente de confirmación de epístolas (17-oct-2026):** Fran exige `contacto@escueladeeudemonia.com`, no `blog@pablotovar.com`. La captura recibida muestra el remitente y copy del blog antiguo, pero no identifica qué formulario produjo ese correo. El 18-oct una captura del panel API/integraciones verifica doble opt-in ON y el remitente requerido; la captura anterior no permite identificar qué formulario produjo aquel correo. Acertar el grupo en WordPress no acredita entrega. No se corrige añadiendo un campo al HTML de Astro ni desactivando el doble opt-in. No modificar remitentes globales, otros formularios o datos legales por deducción. No enviar pruebas desde el agente.
- **Texto de confirmación pendiente:** Fran confirma el funcionamiento y la recepción. La captura muestra promesas de entregar el libro; revisar la plantilla de confirmación correcta en Classic antes de dar por terminado el copy. No cambiar grupos ni confirmaciones compartidas por deducción. Fran rechaza más depuración con DevTools; realizar las comprobaciones técnicas desde el agente.
- **DOM de formularios Kadence:** el input oculto `name="action"` oculta la propiedad DOM `form.action`, que pasa a devolver el propio input. Leer el destino con `form.getAttribute("action")`; corrección publicada mediante PR #56 (merge `95513b8`), HTML público y destino del POST verificados en Chromium con envío interceptado el 18-oct. La prueba Chromium `scripts/comprobar-formulario-navegador.mjs` ejecuta el HTML/JS construido contra un servidor local, bloquea todas las conexiones externas y verifica el destino del POST y la confirmación. En CI usa `/usr/bin/google-chrome`; en este VPS, `CHROME_PATH=/home/fran/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome`. Nunca usar una dirección real en esta prueba.
- **Suscripción de epístolas (19-oct-2026):** usar el nuevo formulario MailerLite proporcionado por Fran: `6138835` / `c2f9e8`, destinado por él al grupo Newsletter. Configuración pública en `src/data/suscripcion.mjs`. Sustituye la conexión Kadence/WordPress anterior; ya no existen sus rutas proxy, middleware ni configuración nginx generada. La portada ofrece un bloque destacado después del hero hacia `/epistolas/#suscribirse`. CI verifica el formulario en Chromium con los scripts públicos de MailerLite, interceptando todos los envíos (también JSONP); nunca debe crear suscriptores ni enviar correos reales. La recepción y confirmación reales corresponden a una persona autorizada. Antecedentes y verificación: `docs/2026-10-17-suscripcion-epistolas.md`.
- **Programación por GitHub Actions (14-sep):** las pruebas manuales pasaron pero el calendario nunca disparó; causa no determinada. No confiar en un `dry-run`.
- **README:** actualizado el 1-oct con las rutas, comandos y el frontmatter real; `AGENTS.md` conserva las restricciones operativas.
- Sep-2026: una sesión corrigió una incompatibilidad de Vite (hoy `vite` figura como devDependency) y dejó `npm run check` y `npm run build` sin errores.

## Protocolo de sesión

Estándar común de `~/Projects` (detalle: `~/Projects/_sistema/PROTOCOLO-SESION.md`). Vale para cualquier herramienta.

- **Al empezar:** `git pull --ff-only`; lee este `AGENTS.md` y, si existe, `ESTADO.md`.
- **Al cerrar:** (1) actualiza `ESTADO.md` si existe; (2) si has aprendido algo durable (comando, trampa, decisión, carpeta nueva) o algo de este archivo ha dejado de ser cierto, corrígelo aquí; (3) `git add -A && git commit -m "<resumen>"` y `git push` **de tu rama de trabajo**. Si en este proyecto `main` despliega en producción (lo dice «Reglas y límites»), no empujes a `main` sin OK de Fran: sube la rama y díselo.
- Nada útil se queda solo en la memoria de una herramienta: si importa, va al repo. Nunca valores de secretos, solo punteros.
- Red de seguridad: cada noche a las 23:30 `~/Projects/_sistema/scripts/sync-todo.sh` sube lo que haya quedado sin commitear.

### Cierre de inscripciones de CreaTuVida (14-oct-2026)

- Fran autorizó cerrar la web el **18-oct-2026 a las 23:59 de Madrid (21:59 UTC)**, conservando los payment links y sin operar Stripe. El estado cerrado está preparado en la PR #45 (`e802c3b`), que debe permanecer abierta hasta el corte.
- Se reutiliza el mecanismo del early bird con `scripts/close-creatuvida-registration.mjs`, su prueba y `.github/workflows/creatuvida-cierre-18-oct.yml`. Verifica fecha, PR, SHA, archivos y CI antes de fusionar; comprueba después el HTML público. Respaldo persistente `systemd --user` en este VPS, unidades en `ops/`.
- Los disparos reales del calendario anterior llegaron después de la fusión de la PR #37; validar un disparo real del respaldo, además del dry-run de Actions. El HTML cambia al completar Coolify tras la fusión, con su latencia de build/deploy.
- La independencia del respaldo es la del disparo: ambos caminos dependen de GitHub para fusionar y de Coolify para desplegar. La prueba real del timer fue en `DRY_RUN=true`: no fusionó ni desplegó el cierre. No presentar esas pruebas como garantía de puntualidad del HTML público.
- Evidencia, instalación, comprobación y cancelación/reapertura: `docs/2026-10-14-cierre-creatuvida.md`. EUW-017 queda en curso hasta verificar el cierre real. La tarifa vigente de La Escuela ya quedó publicada mediante PR #44. La rama antigua `codex/nocturno-2026-10-01` no debe fusionarse.

### Publicación del episodio 65 — completada (15-oct-2026)

- Fran pidió publicar el #65 el **15-oct-2026 a las 00:30 Europe/Madrid (14-oct a las 22:30 UTC)** y entregó el DOCX. La PR #49, SHA revisado `3117a6be98ff87250d6be9ac455e31caf4c4e117`, se fusionó a las **00:30:04** de Madrid, merge `224ffea`. El VPS arrancó a las 00:30:00 y confirmó página, reproductor, índice, RSS y sitemap a las **00:30:35**, con código 0.
- Programación instalada mediante PR #50 y preparación documentada en PR #51. Los disparos reales de GitHub llegaron a las **02:31 y 02:48**, después de la publicación del VPS. El dry-run de Actions no acredita puntualidad del calendario. Mantener un disparador independiente en futuras publicaciones; ambos caminos siguen dependiendo de GitHub/Coolify.
- Fuente y cuerpo: el texto principal del DOCX estaba en una tabla. No extraer solo los párrafos directos de `w:body`. Se corrigieron el encabezado residual #64, «Hay Hay» y la firma duplicada. Simplecast confirmó S5:EP65, 1223 segundos. La ficha fija `Europe/Madrid` para mostrar correctamente la fecha aun al construir en UTC.
- EUW-018 está hecha; cierre publicado mediante PR #52 (merge `dc4b3cf`, CI aprobado). Tras verificar producción se retiraron el workflow del episodio, el script y sus pruebas, las unidades del repo y el timer/servicio y script instalados en el VPS. Evidencias y referencias al código histórico: `docs/publicacion-episodio-65.md`; journal conservado en `evidencias/episodio-65/systemd-publicacion.log` bajo el directorio del proyecto. La programación del cierre de CreaTuVida conserva su workflow y timer propios.
- En este VPS, `gh pr edit` puede fallar al consultar `projectCards` por la retirada de Projects Classic. Para actualizar el cuerpo de una PR, usar la API REST con `gh api --method PATCH .../pulls/<N> --input <archivo.json>`; preparar el JSON con un serializador, sin interpolar cuerpos multilínea en el shell.

### CreaTuVida enero de 2027 (29-oct-2026)

- Nueva edición autorizada por Fran: **13.ª edición, 29–31 enero 2027**, Residencia Salesiana en El Campello. Fran elige tarifa anticipada: **416/624 €**, tarifa general **520/780 €**. Fran confirma el **17-ene-2027 incluido** como fin de la anticipada: cambio a tarifa general el **18-ene a las 00:00 Europe/Madrid** (`17-ene 23:00 UTC`). No reutilizar el corte de octubre.
- Producto nuevo en Stripe real de la Fundación: `prod_VWwNh7gtKVT05T`, cuenta `acct_1UJX36DSZpK2mD7f`. Dos enlaces anticipados publicados en el YAML y dos generales preparados; inventario en `docs/evidencias/ctv-enero-2027/stripe-catalogo.json`. Los anteriores no se modifican.
- La API de la Fundación está disponible mediante la referencia de 1Password del repo operativo, `config/stripe.1password.env`, usando `ai-op run` y `STRIPE_EDE_SECRET_KEY`. Verificar siempre `/v1/account`; el conector de la app puede corresponder a otra cuenta o fallar al autenticar. No imprimir ni copiar claves.
- Se desactivaron el timer del cierre de octubre y los workflows de precios/cierre de octubre. Su código es histórico. La PR #45 ya se fusionó el 18-oct-2026. No reactivar esos programadores para enero.
- Las fechas y los precios también aparecen en la portada y páginas institucionales: revisarlos al cambiar de edición. Detalle y validación: `docs/2026-10-29-creatuvida-enero-2027.md`.

### Fin de la tarifa anticipada de enero (29-oct-2026)

- Fecha confirmada y publicada mediante PR #70: **17-ene-2027 incluido**, tarifa general desde **18-ene 00:00 Madrid / 17-ene 23:00 UTC**. PR futura **#71**, SHA `4736e3e2e91f25ba5b4414942c3c07a6989d4d4f`: no fusionar antes.
- `scripts/finish-creatuvida-early-bird-2027.mjs` comprueba fecha, PR/SHA/CI y cuenta/precios de Stripe. Timer persistente del VPS `eudemonia-ctv-fin-anticipada-20270118.timer`, con acceso existente de 1Password, cierra enlaces anticipados y sesiones abiertas; nunca pagos completados. GitHub respalda la publicación y comprueba públicamente Stripe en Chromium, sin clave.
- Disparo real de ensayo del VPS aprobado el 29-oct a las 13:53:27–31, sin escrituras. La ejecución real se verifica en enero. La caducidad de las operaciones es el 20-ene a las 23:00 UTC. Mantener el SHA y la copia instalada sincronizados si cambia la PR. Runbook: `docs/2026-10-29-fin-anticipada-enero-2027.md`.

### Episodio 66 — programado para el 1-nov-2026

- Fran pide publicar el episodio antes del correo de las 08:00 y permite las 00:00 o 01:00 de Madrid. Se fija **1-nov-2026 a las 01:00 Europe/Madrid (00:00 UTC)**. No fusionar antes la PR #75, SHA `d35d505bfe15ead13a4c760ce5c1b79811decb90`.
- Publicador específico, timer persistente del VPS y respaldo GitHub; ambos verifican PR/SHA/archivos/CI, esperan al corte y caducan a las 07:30 de Madrid. Ensayo real del calendario del VPS sin fusionar ni desplegar. Comprobar la ejecución futura y retirar solo los recursos del episodio tras verificar producción; el programador de CreaTuVida de enero es independiente.
- Fuente DOCX con enlaces y énfasis conservados; enlace de Efectividad Personal corregido y CreaTuVida 29–31 enero confirmado por Fran. Audio verificado: Simplecast S5:EP66, 1580 s. El correo de las 08:00 lo envía el equipo. EUW-028; runbook: `docs/publicacion-episodio-66.md`.

### Cambio de fechas de CreaTuVida (4-nov-2026)

- La confirmación vigente de Pablo, transmitida por Fran, es **26, 27 y 28 de febrero de 2027**, 13.ª edición. Sustituye la fecha de enero de los apartados históricos anteriores. Nombre y descripciones del producto y de los cuatro enlaces actualizados; precios intactos.
- Fran confirma después el **domingo 7-feb-2027 incluido** como fin de anticipada; corte **8-feb 00:00 Europe/Madrid = 7-feb 23:00 UTC**. Horarios, lugar e importes se conservan. Autoriza actualizar metadatos/descripciones con fechas antiguas y reparar el programador. Esta confirmación sustituye los plazos de enero de los apartados históricos.
- PR futura **#71**, SHA `f96959b52cfa59d4638823cc05d2527768c62f9a`, conflicto resuelto y CI aprobada: mantener abierta hasta el corte. Script, comprobaciones públicas, workflow y unidades actualizados a febrero. **Instalación en systemd del VPS pendiente**: esta sesión no accede al bus ni puede escribir fuera del proyecto. Instalador con copia, ensayo sin cambios y verificación en `ops/instalar-fin-anticipada-20270208.sh`. No confundir código versionado con timer instalado. El script antiguo instalado queda bloqueado por SHA y metadatos distintos; no reactivarlo ni restaurar enero. Seguimiento EUW-027 y runbook `docs/2026-11-04-fin-anticipada-febrero-2027.md`.

### Episodio 67 — preparación del 12-nov-2026

- Fuente entregada como DOCX en el repo común, tras el 403 del Google Doc: título exacto «Sí, tú también eres tribal». Contenido en PR #87, SHA `8413fd7ea5f41cf2af5c9749f23ee8558263a259`; fuera de main. Simplecast S5:EP67, 1826 segundos (30:26).
- Fran confirma la fecha y hora FINAL: **domingo 15-nov-2026, 01:00 Europe/Madrid / 00:00 UTC**. La propuesta del 16-nov queda anulada; los episodios salen los días 1 y 15. El DOCX no fija otra fecha/hora. La orden vigente es no fusionar nada a main; tampoco el programador.
- Hora y SHA en `ops/podcast-ep67.json`; `ops/preparar-podcast-ep67.py` genera unidades y cron. Si cambia la hora, ajustar también pubDate de la ficha, revisar/commitear, actualizar el SHA y regenerar antes de reinstalar. El publicador rechaza una ficha con fecha distinta al calendario.
- Timer `eudemonia-podcast-ep67-20261115.timer` y respaldo **solo preparados**: esta sesión no accede a systemd (`No data available`) y no rodea el bloqueo. Instalador `ops/instalar-podcast-ep67.sh`, con ensayo real sin fusión antes de habilitar. Runbook, activación pendiente y límites: `docs/publicacion-episodio-67.md`; EUW-029.
- CTV se cita como en la fuente: 5–7 marzo de 2027. La nota de que la web aún mostraba 26–28 febrero se retiró el 16-nov, cuando la venta ya estaba en marzo.

### Cambio de fechas de CreaTuVida (13-nov-2026)

- Fran confirma **5, 6 y 7 de marzo de 2027**, 13.ª edición, y autoriza actualizar eudemonia.es. Esta fecha sustituye febrero en los apartados anteriores. Horarios, lugar, importes, enlaces y fin de anticipada (7-feb incluido) se conservan. Alcance web, sin operaciones en Stripe ni envíos.
- Actualizadas también las menciones de la edición en páginas institucionales, epístola 23 y episodio 66. Registro, validación y reversión: `docs/2026-11-13-creatuvida-marzo-2027.md`; seguimiento EUW-026/EUW-027.

- PR #71 futura actualizada el 13-nov para conservar marzo y mantener únicamente las tres fuentes de precio. El SHA se resincronizó el 16-nov a `44b399f42058508b0dffc70d948fa744bb31003e` tras rebase sobre el cambio de la anticipada. Guarda del publicador y del instalador sincronizadas, comprobación del HTML general adaptada a marzo.

### Anticipada hasta el 21-feb (16-nov-2026)

- Fran confirma que la tarifa anticipada termina el **domingo 21-feb-2027** a las 23:59 de Madrid. Corte **22-feb 00:00 Europe/Madrid = 21-feb 23:00 UTC**. Las fechas de la formación (5, 6 y 7 de marzo) se conservan. Autoriza actualizar la web y Stripe.
- El programador, el workflow `creatuvida-fin-anticipada-21-feb-2027.yml` y las unidades `eudemonia-ctv-fin-anticipada-20270222` sustituyen el corte del 8-feb. Instalador `ops/instalar-fin-anticipada-20270222.sh`. PR #71 rebased sobre main el 16-nov, SHA `44b399f42058508b0dffc70d948fa744bb31003e`. Guarda `change.head` e instalador sincronizados con ese SHA. No fusionar la PR #71 antes del 22-feb 00:00 Madrid. Registro: `docs/2026-11-16-creatuvida-anticipada-21-feb-2027.md`.
