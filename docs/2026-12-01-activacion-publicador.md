# Publicación desde el admin activada el 1-dic-2026

**Estado vigente:** publicador activado y backend saludable. Reinicio Coolify `iv8uoomoti3bwyt7wjh3ke62`, terminado a las 18:37:37 de Madrid, mismo SHA `f00d03a117206d3cd1207018054863f2be6444aa`. A las 18:38:22, API y Chromium confirman `publishingEnabled=true`, botones «Publicar ahora» y «Programar publicación» habilitados y confirmación real del primero. Se canceló la confirmación y se bloquearon las escrituras de contenido durante el ensayo: **no se publicó contenido de prueba ni se repitió el episodio 68**. Queda observar la siguiente publicación editorial autorizada para acreditar creación de PR, CI, merge y despliegue íntegros desde el botón.

La credencial dedicada queda en **1Password/EDE `sxrsa645bzxgdx3uwmw46kyoia`**, «GitHub — publicador editorial eudemonia.es». Caduca el **1-mar-2027 a las 00:00 de Madrid**; renovar antes. Se instaló solo como variable de ejecución `EDITORIAL_GITHUB_TOKEN`, con `is_buildtime=false`, `is_runtime=true`, valor oculto; activación `EDITORIAL_PUBLISH_ENABLED=true`. La web pública no se redesplegó para esta operación.

## Antecedentes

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

## Autorización y ejecución posterior, 1-dic

Fran responde **«si»** a la solicitud concreta de una credencial temporal de Coolify, solo para el backend editorial, máximo una hora y revocada al finalizar. Esta respuesta resuelve el bloqueo de aprobación anterior; no volver a pedir ese mismo permiso para continuar la operación autorizada.

- Se crea el token temporal **ID 6**, nombre `editorial-activacion-aprobada-20261201`, con alcance de recurso `2zoqi6dzfqdpeow8ifmxo8us`, permisos `read`, `read:sensitive`, `write`, `write:sensitive`, `deploy` y caducidad de una hora. GET del backend correcto; GET de la aplicación web fuera de alcance devuelve 404. No se han modificado variables, SHA ni despliegues.
- Estado del backend: `running:healthy`, SHA `f00d03a117206d3cd1207018054863f2be6444aa`, `EDITORIAL_PUBLISH_ENABLED=false`, sin `EDITORIAL_GITHUB_TOKEN`.
- La fuente GitHub de Coolify es la entrada pública ID 0, `app_id=null`, `installation_id=null`, `is_public=true`. No existe una instalación GitHub App aprovechable para publicar.
- La cuenta propietaria `escueladeeudemonia-afk` es de tipo **User**, no una organización. Soyfranlledo solo tiene permiso de colaborador. Los fine-grained PAT de un colaborador no sirven para este repositorio ajeno: la credencial debe crearse desde la cuenta propietaria, seleccionando únicamente `eudemonia.es`. [Limitación y configuración oficiales](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens).
- El intento nativo de Google con el acceso Escuela (`EDE/xynis7rlsa6cwwnuzns7tfwt3u`) termina en el rechazo «This browser or app may not be secure» antes de enviar contraseña. No se elude el bloqueo ni se cambian credenciales. Se solicita a Fran confirmar que puede abrir GitHub con la cuenta propietaria en su navegador.
- Se prepara el elemento vacío **EDE / `lgvufhsupxg676ir7nl67or67u`**, «PENDIENTE — GitHub publicador editorial eudemonia.es», campo oculto `credential`. Falta que Fran guarde allí el token; no enviarlo por el chat. Contents y Pull requests: escritura; Checks y Metadata: lectura. Registrar fecha de caducidad al completarlo.
- Episodio 68 reconciliado a las **18:27:26 de Madrid**, v11/published/PR105. Copia consistente, `quick_check`, revisión pública, control de versión y auditoría completados; [detalle](publicacion-episodio-68.md). API autenticada y Chromium confirman «Publicada», «Publicación comprobada en la web», contenido bloqueado y Poppins. Sesiones de verificación cerradas. Captura en `entregables/panel-estilos-20261201/episodio-68-reconciliado.png` desde la raíz común.

## Credencial recibida y activación completada

Fran confirma que tiene abierta la cuenta `escueladeeudemonia-afk` y que ha guardado la credencial. La guarda en un **nuevo elemento EDE `sxrsa645bzxgdx3uwmw46kyoia`**, inicialmente «GitHub Personal Access Token». Se utiliza ese elemento y se renombra para identificar su servicio; el placeholder vacío `lgvufhsupxg676ir7nl67or67u` se archiva. No se duplica el secreto ni se pide por chat.

La API de GitHub confirma propietario y repositorio, lectura de PR #105 y sus checks, y escritura mediante una rama temporal apuntando al SHA de main, sin cambios de contenido; la rama se elimina inmediatamente tras verificarla. Cabecera de caducidad: `2027-02-28 23:00:00 UTC`. Esta prueba no crea una PR ni verifica por sí sola el permiso de fusionar una publicación futura.

El token temporal Coolify ID 6 se revocó al quedar pendiente la intervención humana; rechazo HTTP 401 comprobado. Para completar la misma operación autorizada después de recibir la credencial se crea otro token, **ID 7**, nombre `editorial-activacion-aprobada-20261201-final`, mismo alcance exclusivo del backend y duración máxima de una hora. Se conserva el resto de la configuración, cuentas, volumen y SHA. La sustitución del contenedor termina correctamente: `2zoqi6dzfqdpeow8ifmxo8us-20261201T173619`, healthy. **Token ID 7 revocado al finalizar; GET autenticado devuelve HTTP 401.** Ambos accesos temporales quedan retirados.

Comprobación de producción a las **18:38:22 de Madrid**:

- Login, sesión y logout reales; API con `publishingEnabled=true`.
- Publicar ahora habilitado y confirmación real abierta/cancelada; programación habilitada y aviso de preparación oculto.
- Poppins, fondo, colores, escritorio, móvil y vista previa correctos; cero recursos fallidos y cero conexiones externas.
- Misma única entrada v11/published/PR105 antes y después; cero borradores nuevos, cero contenido guardado y cero publicaciones de prueba.
- Dentro del nuevo contenedor, el propio `Publisher.advance` con la credencial runtime valida la PR #105 ya fusionada, archivo y revisión exactos y web pública: devuelve `true`, sin modificar la entrada ni fusionar/publicar de nuevo. Confirma la conexión efectiva del proceso; no sustituye la prueba futura de creación y fusión de una PR nueva.
- Evidencia JSON y capturas: `entregables/panel-estilos-20261201/activacion/` desde la raíz común. El operador bloqueó por CDP cualquier escritura de contenido, incluso ante un error del ensayo.

## Operación y siguiente comprobación

- La publicación y programación ya están activadas. No repetir la reconciliación ni publicar otra vez el episodio 68.
- Renovar la credencial dedicada antes del 1-mar-2027 00:00 Madrid y cambiarla solo en ejecución; registrar la caducidad en 1Password. No instalar el token personal de `gh`.
- Verificar la siguiente publicación genuina desde el panel: creación de PR, CI, merge y revisión pública. Las comprobaciones actuales de configuración/UI/GitHub no se presentan como una publicación nueva de extremo a extremo.
- Para revertir únicamente la activación: `EDITORIAL_PUBLISH_ENABLED=false` y reiniciar solo el backend. Conservar SQLite y las publicaciones; no restaurar la copia indiscriminadamente.

Runbook: [panel editorial](2026-11-26-panel-editorial.md). Enrutamiento vigente: [reparación de estilos](2026-12-01-panel-estilos.md).
