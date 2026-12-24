// Always tries the network first, so edits show up at once; the saved copy is only for when there is no signal.
const STORE = "fitya-6";
const FILES = ["./", "fr/", "en.bin", "fr.bin", "sofia-sans-latin.woff2", "sofia-sans-latin-ext.woff2", "sofia-sans-condensed-latin.woff2", "sofia-sans-condensed-latin-ext.woff2"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(STORE).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(all => Promise.all(all.filter(k => k.startsWith("fitya-") && k !== STORE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(e.request)
      .then(r => { if (r.ok) { const copy = r.clone(); caches.open(STORE).then(c => c.put(e.request, copy)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
