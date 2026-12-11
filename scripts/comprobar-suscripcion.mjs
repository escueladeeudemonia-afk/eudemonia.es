import assert from "node:assert/strict";
import { substackEmbedUrl, substackSubscribeUrl } from "../src/data/substack.mjs";

export function comprobarSuscripcion({ home, epistolas }) {
  assert.match(home, /<a\b[^>]*\bhref="\/epistolas\/#suscribirse"[^>]*>\s*Recibir las epístolas\s*<\/a>/, "Home: falta el enlace a la suscripción");
  const section = epistolas.match(/<section\b[^>]*\bid="suscribirse"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(section?.includes("scroll-mt-24"), "Epístolas: falta el ancla de suscripción");
  assert.ok(section.includes("Una carta al mes, para leer con calma. Gratis, y te puedes ir cuando quieras."), "Epístolas: falta el copy de suscripción");
  assert.ok(section.includes(`src="${substackEmbedUrl}"`), "Epístolas: falta el formulario de Substack de la Escuela");
  assert.match(section, /<iframe\b[^>]*title="[^"]+"/, "Substack: falta el título accesible");
  assert.ok(section.includes(`href="${substackSubscribeUrl}"`), "Substack: falta el enlace alternativo");
  assert.ok(section.includes('href="/privacidad/"'), "Substack: falta privacidad");
  assert.ok(!section.includes("mailerlite.com") && !section.includes("ml_webform_success_"), "Epístolas: queda el formulario anterior");
  const ids = [...epistolas.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, "Epístolas: IDs DOM duplicados");
}
