// Service Worker v3 — Construcción Colectiva Las Lagunas
// Cache seguro: no cachea /api/*, no cachea respuestas de error,
// network-first para navegación, stale-while-revalidate para assets.

const CACHE_NAME = "las-lagunas-v3";
const PRECACHE_URLS = ["/", "/manifest.webmanifest", "/favicon-32.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Permite que el cliente fuerce la activación del SW en espera
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

/** Solo cacheamos respuestas válidas y locales (no opacas cross-origin). */
function isCacheable(response, url) {
  return (
    response &&
    response.ok &&
    response.status === 200 &&
    response.type === "basic" &&
    url.origin === self.location.origin
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // NO interceptar ni cachear /api/*
  if (url.pathname.startsWith("/api/")) return;

  // Navegación: network-first con fallback a cache exacta y luego "/"
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (isCacheable(response, url)) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((r) => r || caches.match("/"))
        )
    );
    return;
  }

  // Assets estáticos: stale-while-revalidate, solo cachear respuestas válidas
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (isCacheable(response, url)) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
