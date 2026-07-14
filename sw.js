/* Service Worker — cache-first for static assets */
const CACHE = 'self-assess-v1';
const URLS = ['/', '/index.html', '/assessment.html', '/css/style.css', '/js/data.js', '/js/app.js'];
self.addEventListener('install', function(e) {
  e.waitUntil(caches.open(CACHE).then(function(c) { return c.addAll(URLS); }));
  self.skipWaiting();
});
self.addEventListener('activate', function(e) {
  e.waitUntil(clients.claim());
});
self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(r) { return r || fetch(e.request); })
  );
});