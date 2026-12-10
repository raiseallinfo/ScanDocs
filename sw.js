// ScanDocs – Service Worker fuer den Offline-Modus · by C.P.
// Version 2.6 · erstellt am 10.12.2026
//
// Ein Service Worker ist ein kleines Programm, das der Browser im Hintergrund
// zwischen App und Internet schaltet. Er merkt sich Dateien in einem Speicher
// ("Cache"). Ohne Internet liefert er die gespeicherten Dateien aus.

const APP_CACHE = "scandocs-app-v2.6";           // eigene Dateien (neuer Name bei jeder Version)
const BIB_CACHE = "scandocs-bibliotheken";       // grosse Bibliotheken (aendern sich nie)

// Beim Installieren: eigene Dateien sofort speichern
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(APP_CACHE).then((c) => c.addAll(["./", "./index.html", "./icon.png", "./manifest.json"])));
});

// Alte App-Versionen aufraeumen
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((namen) => Promise.all(namen.filter((n) => n.startsWith("scandocs-app-") && n !== APP_CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);

  if (url.origin === location.origin) {
    // Eigene Dateien: zuerst Internet (damit Updates sofort ankommen), sonst Speicher
    e.respondWith(
      fetch(e.request)
        .then((antwort) => {
          const kopie = antwort.clone();
          caches.open(APP_CACHE).then((c) => c.put(e.request, kopie));
          return antwort;
        })
        .catch(() => caches.match(e.request, { ignoreSearch: true }).then((t) => t || caches.match("./index.html")))
    );
  } else if (url.hostname === "cdn.jsdelivr.net") {
    // Bibliotheken: zuerst Speicher (schnell, auch offline), sonst Internet und dann speichern
    e.respondWith(
      caches.match(e.request).then((treffer) => treffer || fetch(e.request).then((antwort) => {
        if (antwort.ok) {
          const kopie = antwort.clone();
          caches.open(BIB_CACHE).then((c) => c.put(e.request, kopie));
        }
        return antwort;
      }))
    );
  }
});
