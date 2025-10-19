// Service Worker for Terminal Theme PWA
// Provides offline support and basic caching

const CACHE_VERSION = 'terminal-v1';
const CACHE_FILES = [
  '/',
  '/css/style.css',
  '/js/theme.js',
  '/offline/'
];

// Install event - cache essential files
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => {
        console.log('[Service Worker] Caching essential files');
        return cache.addAll(CACHE_FILES);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_VERSION) {
            console.log('[Service Worker] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request)
          .then((fetchResponse) => {
            // Cache new resources
            return caches.open(CACHE_VERSION).then((cache) => {
              // Only cache GET requests from same origin
              if (event.request.method === 'GET' && event.request.url.startsWith(self.location.origin)) {
                cache.put(event.request, fetchResponse.clone());
              }
              return fetchResponse;
            });
          })
          .catch(() => {
            // Offline fallback
            if (event.request.mode === 'navigate') {
              return caches.match('/offline/');
            }
          });
      })
  );
});
