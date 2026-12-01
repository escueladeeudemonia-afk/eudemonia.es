# Botón de publicación: activación pendiente de accesos vigentes

El 1-dic-2026, después de reparar los estilos (PR #104), Fran comunica que «Publicar ahora» no funciona. La acción depende de `publishingEnabled`, que la API devuelve como `false`: falta completar la puesta en servicio del publicador, documentada desde el 26-nov. El botón no se debe habilitar solo en el navegador.

## Comprobaciones de esta sesión

**Corrección del diagnóstico tras la pregunta de Fran:** el elemento «Negocio → GitHub» contiene literalmente «Inicia sesión con Google» en el campo `username`. El operador anterior envió ese texto como usuario; su rechazo **no acredita una contraseña incorrecta**. La petición de actualizar la contraseña de GitHub fue incorrecta y se ha retirado. La API autenticada del VPS confirma la cuenta **Soyfranlledo (Fran Lledó)** y permiso `push` en `escueladeeudemonia-afk/eudemonia.es` (sin `admin`/`maintain`). Falta completar la autenticación web correcta para preparar la credencial dedicada; no copiar la credencial de `gh` al backend. El rechazo de Coolify se comprobó con un email real y continúa pendiente.

- Acceso real de Fran al panel: correcto. API: `publishingEnabled=false`, un contenido en estado `draft` y cero trabajos asociados. Logout de la sesión de comprobación completado. No se modificó ni se publicó el borrador.
- «Negocio → GitHub», item `ex472k5shzzfvesvxv6mkiigje`: intento único por el formulario nativo en Chromium. GitHub devuelve `Incorrect username or password.`. El elemento indica última actualización 16-nov; no tiene campos de acceso duplicados. No se ha intentado recuperar/cambiar la contraseña ni crear una credencial con el token personal de `gh`.
- «EDE → Coolify Eudemonía», item `ykecxxrwovoezbdrfvbmozmecu`: el operador HTTP ya existente no inicia sesión. Verificación mediante el formulario nativo en Chromium: `These credentials do not match our records.`. No se ha modificado la instancia, las variables ni el servicio editorial.
- Los navegadores de comprobación son efímeros y se han cerrado. Credenciales solo en memoria; ninguna contraseña, cookie o token se ha copiado a estos documentos.

Se solicitó inicialmente actualizar ambos accesos; la petición sobre GitHub se retira por el error de interpretación documentado arriba. Revisar su acceso mediante Google y resolver por separado el rechazo de Coolify. La autorización para completar la activación existe; falta acceso operativo válido, no otro permiso de despliegue. La contraseña no se solicita por chat.

## Continuación

1. Revalidar los accesos actualizados y crear una credencial dedicada al repositorio `escueladeeudemonia-afk/eudemonia.es`, con Contents y Pull requests de escritura, Checks/Metadata de lectura. Guardarla en 1Password/EDE; no instalar el token personal de `gh` en el servicio.
2. Leer el estado actual del backend `2zoqi6dzfqdpeow8ifmxo8us` y la cola antes de cambiar nada. Crear copia consistente de SQLite y conservar el volumen `/data`, las cuentas y los borradores.
3. Configurar la credencial únicamente en ejecución; comprobar permisos/repositorio y después activar `EDITORIAL_PUBLISH_ENABLED`. Verificar salud, sesión, controles habilitados y conservación del borrador.
4. No publicar el episodio abierto como prueba de la reparación. Una publicación real requiere la orden editorial correspondiente; hasta verificar ese recorrido, no declarar validado el circuito completo GitHub → CI → Coolify → web.

Runbook del servicio y límites: [panel editorial](2026-11-26-panel-editorial.md). El enrutamiento vigente sirve HTML/estilos desde la web y solo `/admin/api/` desde el backend: [reparación de estilos](2026-12-01-panel-estilos.md).
