# Formularios de Substack en epístolas y podcast

Fran autoriza el 11-dic-2026 sustituir y publicar los formularios de newsletter de ambas secciones, con diseño integrado en la web. Se trabaja sobre producción `bcf2e17`, revisada frente al canónico y las ramas locales; el canónico y sus cambios PM permanecen intactos.

`SubstackForm.astro` usa el iframe oficial de `https://newsletter.eudemonia.es/embed`, con marco granate, esquinas suaves, ancho adaptable y un enlace directo alternativo a `/subscribe`. Incluye título accesible y acceso a la privacidad de la Escuela. La sección de epístolas conserva su ancla y copy; la portada del podcast contiene los mismos dos puntos de suscripción. Los recursos siguen usando MailerLite/Tally y sus entregas no cambian.

Validación local: check sin errores (siete sugerencias existentes), pruebas Node aprobadas, build de 123 páginas y smoke de 69 episodios/reproductores. Chromium con iframe público real: 390 y 1280 px, cero desbordamiento, formulario visible y sin recorte. Capturas en la raíz común `entregables/2026-12-11-substack-web/`. Ninguna alta ni evento Analytics durante la revisión visual. Regresión del formulario de recurso y doce escenarios GA4 con todas las entregas interceptadas; una primera aserción temporal falló bajo concurrencia y pasó en ejecución aislada, sin modificar límites ni la lógica de los recursos.

El iframe no expone un callback de confirmación verificado al sitio: no se inventa una conversión GA4 por clic o carga. Las pruebas anteriores de epístolas/MailerLite se adaptan al nuevo destino y la regresión de MailerLite se mantiene en el formulario del libro.

La orden incluye publicar tras las comprobaciones mediante PR, sin push directo a main. Pendiente completar aquí el resultado del despliegue y la comprobación pública.

Reversión: revertir la PR de este cambio y comprobar de nuevo ambos índices; no modificar los formularios ni automatizaciones de recursos.
