self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Cache les assets essentiels pour offline
self.addEventListener("fetch", (event) => {
  if (event.request.url.includes("/_next/static") || event.request.url.includes("/icon")) {
    event.respondWith(
      caches.match(event.request).then((response) => response || fetch(event.request)),
    );
  }
});
