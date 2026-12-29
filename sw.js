// HiNo English — Offline-Capable PWA Service Worker (v124)
const CACHE_NAME = 'hino-english-pwa-v169';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/pwa-icon.svg',
  './vendor/lucide.min.js',
  './css/styles.css?v=fix-169',
  './css/home.css?v=fix-169',
  './js/app.js?v=fix-169',
  './js/sound-fx.js?v=fix-169',
  './js/living-world.js?v=fix-169',
  './js/ai-coach.js?v=fix-169',
  './js/essay-grader.js?v=fix-169',
  './js/cloud-auth.js?v=fix-169',
  './js/pdf-store.js?v=fix-169',
  './js/data-vocab.js?v=20261217c',
  './js/data-idioms.js?v=20261215h',
  './js/data-comm-all.js?v=20261217a',
  './js/daily-plan.js?v=20261215x',
  './js/data-situations.js?v=2'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.allSettled(APP_SHELL.map(url => cache.add(url).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Never intercept Firebase, Google APIs, or external analytics
  if (url.origin !== self.location.origin) return;

  // Network-First for HTML/JS/CSS so online users always get latest updates, while offline falls back cleanly to cache
  if (req.mode === 'navigate' || /\.(html|js|css|json|webmanifest)(\?|$)/i.test(url.pathname + url.search)) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then(cached => cached || caches.match('./index.html')))
    );
    return;
  }

  // Cache-First for static images/icons/assets
  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
