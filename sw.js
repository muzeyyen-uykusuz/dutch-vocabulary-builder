// Service worker: keeps a copy of the app on the phone so it also works offline.
// It always tries the internet first (so you get the newest version),
// and uses the saved copy only when there is no connection.

const CACHE = "dutch-words-v11";
const FILES = ["./", "./index.html", "./words.js", "./pictures.js", "./stories.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request).then(saved => saved || caches.match("./index.html")))
  );
});
