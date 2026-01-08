const CACHE_NAME = 'quiz-adventure-v1';
const urlsToCache = [
  '/',
  'index.html',
  'styles.css',
  'script.js',
  // Add images and sounds
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
  );
});