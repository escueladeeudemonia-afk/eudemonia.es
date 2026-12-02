# Episodio 68 publicado el 1-dic-2026

Fran ordena «Pues publica ya no entiendo» después de revisar el borrador y reclamar el botón del panel. Se publica el único borrador existente, **«Regalas mucho. Y regalas mal.»**, mediante el acceso GitHub operativo del VPS y una PR de un solo contenido. No se instala la credencial personal de gh en el servicio editorial.

- URL: https://eudemonia.es/podcast/ep68-lo-que-hace-el-dinero-cuando-lo-regalas-dinero-y-buena-vida-9-ep68/
- Fuente: entrada `1fce2beb-84cb-4287-ad5a-1acd2f0b2b38`, versión 10, guardada a las `2026-12-01T13:32:09.310Z`. Relectura inmediatamente anterior al merge confirma igualdad de todos los campos.
- Conversión: `publicationFile` del propio panel. Comparación exacta del archivo con la conversión del borrador aprobada; título, descripción, cuerpo, slug y reproductor conservados. Fecha de publicación: `2026-12-01T15:56:19.459Z` (16:56 de Madrid).
- Simplecast: `0251cbaf-022b-45e8-97b6-08772f836f01`; API pública confirma temporada 5, episodio 68 y 1824 segundos. El título del panel se conserva aunque el del reproductor sea distinto.
- PR [#105](https://github.com/escueladeeudemonia-afk/eudemonia.es/pull/105), contenido `4e56fa22b69670451d2199668dab8e3c90caa7c3`; merge `31148e3152983caadd96f0f3a463e59642ad75c1` a las 17:00:39 de Madrid.
- Pruebas: check sin errores/avisos (7 hints previos), 93/93 tests, build de 123 páginas, smoke con 69 episodios y reproductores. CI `validar` aprobada antes del merge: [ejecución](https://github.com/escueladeeudemonia-afk/eudemonia.es/actions/runs/46685404954).
- Producción verificada a las **17:01:21 de Madrid** por `Publisher.verify`: revisión exacta, título, canonical, fecha, índice, sitemap, Simplecast y RSS correctos.
- Revisión editorial: `455668f2afccdacac1eb3e6052ba6ece806c2b25dc2dbc565ab285909b3716be`.

## Estado del panel y continuación

El episodio está en la web y, desde las **18:27:26 de Madrid**, también consta como `published` en el panel, versión 11. Reconciliación autorizada dentro de la activación del admin: se exigió que la entrada siguiese en v10/draft, sin job y sin trabajos en cola; se comparó la revisión exacta y se volvió a ejecutar `Publisher.verify` contra la web. Antes de escribir se creó `/data/backups/antes-reconciliar-ep68-20261201.sqlite` mediante `VACUUM INTO`, con `PRAGMA quick_check=ok` y permisos privados.

La actualización usó transacción, relectura íntegra y control de versión. Conserva contenido, fecha original y `publishedAt=2026-12-01T16:01:21.224Z`; vincula PR #105, rama, SHA y revisión. Auditoría `reconcile-published-pr105`. Comprobación posterior por HTTPS autenticado: una entrada, episodio 68, v11, `published`, PR 105; logout confirmado. **No volver a publicar el episodio 68.**

La publicación desde el admin se activa posteriormente con la credencial dedicada que Fran guarda en EDE. API/UI verificadas a las 18:38:22; botones habilitados. Esta reconciliación no acredita por sí sola una publicación nueva desde el botón: observar el siguiente contenido genuino. [Activación y verificación](2026-12-01-activacion-publicador.md).
