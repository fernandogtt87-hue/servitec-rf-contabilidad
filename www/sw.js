const CACHE = 'servitec-rf-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './js/supabase.js',
  './js/xlsx.full.min.js',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
