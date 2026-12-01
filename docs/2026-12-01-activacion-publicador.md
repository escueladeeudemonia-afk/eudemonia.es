# Botón de publicación: activación pendiente de accesos vigentes

El 1-dic-2026, después de reparar los estilos (PR #104), Fran comunica que «Publicar ahora» no funciona. La acción depende de `publishingEnabled`, que la API devuelve como `false`: falta completar la puesta en servicio del publicador, documentada desde el 26-nov. El botón no se debe habilitar solo en el navegador.

## Comprobaciones de esta sesión

**Corrección del diagnóstico tras la pregunta de Fran:** el elemento «Negocio → GitHub» contiene literalmente «Inicia sesión con Google» en el campo `username`. El operador anterior envió ese texto como usuario; su rechazo **no acredita una contraseña incorrecta**. La petición de actualizar la contraseña de GitHub fue incorrecta y se ha retirado. La API autenticada del VPS confirma la cuenta **Soyfranlledo (Fran Lledó)** y permiso `push` en `escueladeeudemonia-afk/eudemonia.es` (sin `admin`/`maintain`). Falta completar la autenticación web correcta para preparar la credencial dedicada; no copiar la credencial de `gh` al backend. El rechazo de Coolify se comprobó con un email real y continúa pendiente.

- Acceso real de Fran al panel: correcto. API: `publishingEnabled=false`, un contenido en estado `draft` y cero trabajos asociados. Logout de la sesión de comprobación completado. En esa comprobación inicial no se modificó ni se publicó el borrador; después Fran ordenó publicar el episodio 68, como se registra más abajo.
- «Negocio → GitHub», item `ex472k5shzzfvesvxv6mkiigje`: intento único por el formulario nativo en Chromium. GitHub devuelve `Incorrect username or password.`. El elemento indica última actualización 16-nov; no tiene campos de acceso duplicados. No se ha intentado recuperar/cambiar la contraseña ni crear una credencial con el token personal de `gh`.
- «EDE → Coolify Eudemonía», item `ykecxxrwovoezbdrfvbmozmecu`: el operador HTTP ya existente no inicia sesión. Verificación mediante el formulario nativo en Chromium: `These credentials do not match our records.`. No se ha modificado la instancia, las variables ni el servicio editorial.
- Los navegadores de comprobación son efímeros y se han cerrado. Credenciales solo en memoria; ninguna contraseña, cookie o token se ha copiado a estos documentos.

Se solicitó inicialmente actualizar ambos accesos; la petición sobre GitHub se retira por el error de interpretación documentado arriba. Revisar su acceso mediante Google y resolver por separado el rechazo de Coolify. La autorización para completar la activación existe; falta acceso operativo válido, no otro permiso de despliegue. La contraseña no se solicita por chat.

## Publicación posterior autorizada

Fran ordena «Pues publica ya no entiendo». El episodio 68 se publica con el borrador v10 íntegro por PR #105 (`31148e3`); producción verificada el 1-dic a las 17:01:21 de Madrid. El servicio sigue apagado y su entrada permanece en draft. Antes de activar la cola, reconciliar esa entrada con la publicación existente, sin volver a publicarla. [Fuente, revisión y evidencia](publicacion-episodio-68.md).

## Revisión posterior de la activación, 1-dic

Fran aclara que publicar el episodio no resuelve publicar desde el admin. La API sigue devolviendo `publishingEnabled=false`; se confirma una única entrada, episodio 68, v10, `draft`, sin job. No se ha modificado la base de datos ni la configuración en esta revisión.

Se recupera acceso a la consola del servidor **VPSeudemonia / 131120552 / 77.42.122.67**, usando el API Hetzner y la credencial root ya guardados en EDE. La clave SSH local sigue sin estar instalada: no instalarla ni modificar SSH para continuar. La consola permite confirmar que el contenedor editorial `2zoqi6dzfqdpeow8ifmxo8us-20261126T155804` está healthy. Se cerró la sesión al terminar las comprobaciones.

El inicio nativo de GitHub con Google llega correctamente a la verificación en dos pasos de `fran@franlledo.com`, que pide confirmación en YouTube del iPhone 16 Pro. Se solicita esa intervención a Fran; el aviso caduca antes de completarla. No se ha creado ninguna credencial GitHub nueva. Al reanudar, repetir el acceso nativo y coordinar un aviso vigente; no pedir que se cambie la contraseña por los rechazos del formulario alternativo.

**Bloqueo de aprobación:** la revisión automática rechazó crear un token temporal de Coolify con `read`, `read:sensitive`, `write`, `write:sensitive` y `deploy`, limitado a la aplicación editorial y con duración de dos horas, por requerir autorización explícita para los permisos de configuración/despliegue. El comando rechazado no se ejecutó y no existe ese token remoto. Su material local se eliminó. No reintentar la misma acción por otra vía sin resolver la aprobación.

Se pide a Fran una autorización concreta: credencial de administración limitada **solo al servicio editorial**, máximo **una hora**, revocada al finalizar. Propuesta de ejecución, pendiente de esa respuesta y de completar Google:

1. Crear la credencial GitHub dedicada al único repositorio, con los permisos ya definidos, y guardarla en EDE. Verificar identidad y acceso antes de instalarla.
2. Crear una copia consistente de `/data/editorial.sqlite`. Comparar la entrada v10 con la revisión pública `455668f2afccdacac1eb3e6052ba6ece806c2b25dc2dbc565ab285909b3716be`; si cambió, detener la reconciliación y conservar las modificaciones.
3. Reconciliar únicamente la entrada del episodio 68 con la PR #105 y su publicación existente, con control de versión y auditoría. No volver a publicar el contenido.
4. Mediante el acceso temporal autorizado, configurar `EDITORIAL_GITHUB_TOKEN` y `EDITORIAL_PUBLISH_ENABLED=true` **solo como variables de ejecución** de la aplicación `2zoqi6dzfqdpeow8ifmxo8us`; conservar SHA, volumen, cuentas y demás parámetros. Redesplegar solo este servicio.
5. Comprobar salud, API autenticada, botón y programación desde Chromium, lectura del episodio publicado y ausencia de trabajos inesperados. Distinguir esas pruebas de una publicación editorial nueva: no crear contenido público ficticio ni declarar probado un envío que no se haya ejecutado.
6. Revocar la credencial temporal de Coolify y verificar su rechazo. Para revertir la activación, poner `EDITORIAL_PUBLISH_ENABLED=false` y reiniciar solo el backend; no restaurar la base de datos indiscriminadamente ni deshacer el episodio publicado.

## Continuación

1. Revalidar los accesos actualizados y crear una credencial dedicada al repositorio `escueladeeudemonia-afk/eudemonia.es`, con Contents y Pull requests de escritura, Checks/Metadata de lectura. Guardarla en 1Password/EDE; no instalar el token personal de `gh` en el servicio.
2. Leer el estado actual del backend `2zoqi6dzfqdpeow8ifmxo8us` y la cola antes de cambiar nada. Crear copia consistente de SQLite y conservar el volumen `/data`, las cuentas y los borradores.
3. Configurar la credencial únicamente en ejecución; comprobar permisos/repositorio y después activar `EDITORIAL_PUBLISH_ENABLED`. Verificar salud, sesión, controles habilitados y conservación del borrador.
4. El episodio 68 ya está publicado por la orden posterior de Fran: reconciliar su estado con PR #105 y la revisión documentada. No usarlo para una segunda publicación de prueba. Hasta verificar una publicación autorizada desde el propio panel, no declarar validado el circuito completo del botón.

Runbook del servicio y límites: [panel editorial](2026-11-26-panel-editorial.md). El enrutamiento vigente sirve HTML/estilos desde la web y solo `/admin/api/` desde el backend: [reparación de estilos](2026-12-01-panel-estilos.md).
