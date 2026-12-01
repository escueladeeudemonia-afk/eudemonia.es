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

El episodio está en la web. El botón continúa apagado por la activación pendiente del backend y la entrada SQLite conserva el estado `draft` de la versión 10; no se ha alterado su contenido ni falsificado su estado mediante la API. **No volver a publicar el episodio 68.** Al recuperar acceso al servicio, hacer copia consistente y reconciliar esta entrada con la PR #105, el SHA, la fecha y la revisión ya publicados antes de activar la cola. Si el borrador ha cambiado, conservar esos cambios y tratarlo como una revisión posterior.

La protección existente contra números ya publicados impedirá crear otra publicación 68, pero no sustituye la reconciliación del estado. Esta publicación manual no acredita el funcionamiento del botón ni cierra EDE-045. [Activación pendiente](2026-12-01-activacion-publicador.md).
