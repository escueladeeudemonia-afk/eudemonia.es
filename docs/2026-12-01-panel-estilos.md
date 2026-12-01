# Recuperación del diseño del panel editorial

Fran comunica el 1-dic-2026 que el panel ha perdido la estética y adjunta una captura del editor de podcast: tipografía del navegador, fondo blanco y botones sin colores.

## Causa comprobada

GET de `https://eudemonia.es/admin/`: HTTP 200. Su HTML pide `/_astro/index.BEdyeJmn.css`, que devuelve **404**. La hoja específica del panel `index.wBqBmcCT.css` y el JS siguen devolviendo 200. Por eso se conserva parte de la distribución pero desaparecen los tokens de color, el reset y las fuentes.

Nginx enviaba todo `/admin/` al backend editorial, fijado al build `f00d03a`, mientras `/_astro/` lo servía la web, actualizada por sus despliegues independientes. La comprobación anterior del panel usaba un único servidor/build y no reproducía esa separación.

## Corrección

- Nginx sirve las pantallas `/admin/` y `/admin/vista-previa/` desde su build web, junto a sus propios recursos versionados.
- Solo `/admin/api/` se deriva al servicio editorial. Se conservan ruta de cookies, CSP, no-store, noindex, origen canónico, SQLite y credenciales.
- La modificación es de nginx; no requiere recrear el backend ni modificar borradores, cuentas o publicación/programación.
- Los cambios de UI/plantilla ya no exigen reconstruir el backend. Un cambio del contrato API sí requiere coordinar versiones.

Este apartado sustituye la indicación del runbook del 26-nov de derivar todo `/admin/` y mantener dos builds de interfaz sincronizados. El backend conserva su carpeta estática para desarrollo, pero producción no la utiliza para servir las pantallas.

## Validación

- `npm run check`: cero errores/avisos, siete hints anteriores.
- `npm test`: 93 pruebas aprobadas; los servidores locales requieren ejecución fuera del sandbox que bloquea puertos.
- `npm run build`: 122 páginas. `npm run smoke`: correcto, incluidos 68 episodios, RSS, guía, formularios y exclusión del panel de analítica/sitemap.
- `scripts/comprobar-editorial-navegador.mjs`: login, edición, pegado, guardado y vista previa, programación local, cancelación, podcast y logout; escritorio 1365 y móvil 390 sin desbordamiento ni conexiones externas. Se añaden aserciones de Poppins, fondo papel y botones granate. Capturas revisadas visualmente en `entregables/panel-estilos-20261201/` de la raíz del proyecto.
- `scripts/comprobar-editorial-proxy.mjs`: nginx real en contenedor efímero con el build vigente y un backend que contiene HTML antiguo. La configuración anterior falla al devolver ese HTML; la corregida sirve las dos pantallas y todos sus CSS/JS del build vigente. Verifica cabeceras, www, sesión anónima, login/logout y cookie segura; la web y la interfaz siguen respondiendo al detener el backend. Cuenta ficticia y SQLite en memoria, sin publicador. Incorporado al CI.

## Despliegue

Preparado sobre `f7138d4` (main vigente), rama `fix/panel-estilos-20261201`, árbol `webs/eudemonia.es/worktrees/panel-estilos-20261201`. El canónico y el árbol editorial anterior conservan su estado. Pendiente completar PR/CI, despliegue y comprobación HTTPS.

Recuperación: revertir el cambio de nginx mediante PR si fuese necesario, conservando el servicio y volumen editorial. Esa reversión recuperaría también la dependencia de los hashes antiguos; no presentarla como una reparación de estilos.
