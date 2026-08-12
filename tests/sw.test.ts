import { test, expect } from "bun:test";
import { readFileSync } from "fs";
import { join } from "path";

/**
 * E. Service Worker — /api/ excluido, respuestas no-ok no se cachean, versión correcta.
 */

const SW_PATH = join(import.meta.dir, "../public/sw.js");
const swContent = readFileSync(SW_PATH, "utf-8");

test("el cache version fue incrementado a v3", () => {
  expect(swContent).toContain('CACHE_NAME = "las-lagunas-v3"');
  expect(swContent).not.toContain('las-lagunas-v2');
});

test("no intercepta ni cachea /api/*", () => {
  expect(swContent).toMatch(/url\.pathname\.startsWith\(["']\/api\/["']\)/);
});

test("no cachea respuestas de error (verifica response.ok y status 200)", () => {
  // La función isCacheable debe verificar response.ok y status === 200
  expect(swContent).toMatch(/response\.ok/);
  expect(swContent).toMatch(/response\.status\s*===\s*200/);
});

test("no cachea respuestas opacas cross-origin (verifica response.type)", () => {
  expect(swContent).toMatch(/response\.type\s*===\s*["']basic["']/);
});

test("el SW escucha mensajes SKIP_WAITING del cliente", () => {
  expect(swContent).toMatch(/addEventListener\(["']message["']/);
  expect(swContent).toContain("SKIP_WAITING");
});

test("navegación usa network-first con fallback a cache", () => {
  expect(swContent).toMatch(/request\.mode\s*===\s*["']navigate["']/);
  // El fallback debe buscar cache exacta y luego "/"
  expect(swContent).toContain('caches.match(request)');
  expect(swContent).toContain('caches.match("/")');
});

test("navegación solo cachea si isCacheable", () => {
  // En el handler de navegación, el cache.put debe estar protegido por isCacheable
  const navSection = swContent.substring(
    swContent.indexOf('request.mode === "navigate"'),
    swContent.indexOf('request.mode === "navigate"') + 600
  );
  expect(navSection).toContain("isCacheable");
});
