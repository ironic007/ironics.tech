// Service worker Ruang Agent: cache halaman statis saja.
// API, token, dan data ruang TIDAK pernah di-cache.
const CACHE = "ruang-agent-v1";
const STATIC = ["/chat.html", "/papan.html", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png", "/install.js"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(STATIC)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // Hanya GET statis satu origin; API dan origin lain selalu jaringan.
  if (e.request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  e.respondWith(
    fetch(e.request).then((r) => {
      if (r.ok && STATIC.includes(url.pathname)) {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(url.pathname, copy));
      }
      return r;
    }).catch(() => caches.match(url.pathname))
  );
});
