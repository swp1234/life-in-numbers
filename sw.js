const CACHE_NAME = 'life-in-numbers-v5-bridge225-storycard-viral1';
const ASSETS = [
  '/life-in-numbers/',
  '/life-in-numbers/index.html',
  '/life-in-numbers/css/style.css',
  '/life-in-numbers/js/app.js',
  '/life-in-numbers/js/i18n.js',
  '/life-in-numbers/js/locales/ko.json',
  '/life-in-numbers/js/locales/en.json',
  '/life-in-numbers/js/locales/ja.json',
  '/life-in-numbers/js/locales/zh.json',
  '/life-in-numbers/js/locales/hi.json',
  '/life-in-numbers/js/locales/ru.json',
  '/life-in-numbers/js/locales/es.json',
  '/life-in-numbers/js/locales/pt.json',
  '/life-in-numbers/js/locales/id.json',
  '/life-in-numbers/js/locales/tr.json',
  '/life-in-numbers/js/locales/de.json',
  '/life-in-numbers/js/locales/fr.json',
  '/life-in-numbers/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
