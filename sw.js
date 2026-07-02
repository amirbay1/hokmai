const CACHE_NAME = 'hokm-v1';
const urlsToCache = [
  '/hokmai',
  '/hokmai/index.html',
  '/hokmai/manifest.json',
  '/hokmai/icon-192.png',
  '/hokmai/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
