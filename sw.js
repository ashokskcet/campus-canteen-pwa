const CACHE = "canteen-v2";
const FILES = ["./", "index.html",
  "manifest.json", "icon-192.png", "icon-512.png"];

// Save the app files when installed
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

// Use the saved copy first, otherwise go to the network
self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
