// SWAYLO Web: cache everything so it works offline after the first visit. © 2026 Shyam Mohan.
const CACHE = "swaylo-web-v1";
self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(["./", "./index.html", "./charms.json", "./manifest.webmanifest", "./icon-192.png", "./apple-touch-icon.png"]);
    const list = await (await fetch("./charms.json")).json();
    await c.addAll(list.map(x => "./charms/" + x.f));
  })());
  self.skipWaiting();
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
