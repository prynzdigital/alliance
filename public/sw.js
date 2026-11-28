// SOC Alliance service worker. Deliberately minimal: pages always come from
// the network (so content edited in the admin is never served stale), and only
// when the visitor is offline does it show a branded "you're offline" page.
// Bump VERSION when offline.html or its icon changes.
const VERSION = "v1";
const CACHE = `soc-offline-${VERSION}`;
const OFFLINE_URL = "/offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll([OFFLINE_URL, "/icons/icon-192.png"]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("soc-offline-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // The offline page's own icon, from the cache when the network is down.
  if (url.pathname === "/icons/icon-192.png") {
    event.respondWith(fetch(request).catch(() => caches.match(request)));
    return;
  }

  // Page loads only; the admin is left entirely to the network.
  if (request.mode !== "navigate" || url.pathname.startsWith("/admin")) return;
  event.respondWith(fetch(request).catch(() => caches.match(OFFLINE_URL)));
});
