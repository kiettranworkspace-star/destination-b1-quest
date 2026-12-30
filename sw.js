// HiNo English — Offline-Capable PWA Service Worker (v124)
const CACHE_NAME = 'hino-english-pwa-v230';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/pwa-icon.svg',
  './assets/big-update/hero-capy-banner.webp?v=fix-226',
  './assets/big-update/world-map-4realms.webp?v=fix-226',
  './assets/big-update/quest-chest-3d.webp?v=fix-226',
  './vendor/lucide.min.js',
  './css/styles.css?v=fix-230',
  './css/home.css?v=fix-227',
  './css/exercises-mobile.css?v=fix-226',
  './js/app.js?v=fix-230',
  './js/big-update-kit.js?v=fix-226',
  './js/big-update-modes.js?v=fix-226',
  './js/pdf-viewer.js?v=fix-226',
  './js/ui-i18n.js?v=fix-226',
  './js/sound-fx.js?v=fix-226',
  './js/living-world.js?v=fix-226',
  './js/ai-coach.js?v=fix-226',
  './js/essay-grader.js?v=fix-226',
  './js/cloud-auth.js?v=fix-226',
  './js/pdf-store.js?v=fix-226',
  './js/data-vocab.js?v=20261217c',
  './js/data-idioms.js?v=20261215h',
  './js/data-comm-all.js?v=20261217a',
  './js/daily-plan.js?v=20261215x',
  './js/data-situations.js?v=2',
  './js/data-curriculum.js',
  './js/book-pages.js',
  './js/illustrations.js?v=20261215y',
  './js/arcade-games.js?v=home-preview-4',
  './js/capy-icons.js?v=vocab-capy-9',
  './js/modules/telemetry.js?v=fix-226',
  './js/modules/event-router.js?v=fix-226',
  './js/modules/state-store.js?v=fix-226',
  './js/modules/vocab-helpers.js?v=fix-226',
  './js/modules/exercise-helpers.js?v=fix-226',
  './js/modules/book-pan-zoom.js?v=fix-226',
  './js/modules/comm-ui.js?v=fix-226',
  './js/modules/vocab-ui.js?v=fix-226',
  './js/modules/vocab-drill-ui.js?v=fix-230',
  './js/modules/ai-quota-hud.js?v=fix-229',
  './js/modules/exercises-ui.js?v=fix-230',
  './js/modules/settings-ui.js?v=fix-226',
  './js/modules/home-book-ui.js?v=fix-226',
  './assets/capy-idle/01-uong-nuoc.webp',
  './assets/capy-idle/02-an-ga.webp',
  './assets/capy-idle/03-nang-ly.webp',
  './assets/capy-idle/04-lap-lanh.webp',
  './assets/capy-idle/05-ve.webp',
  './assets/capy-idle/06-deo-tai-nghe.webp',
  './assets/capy-idle/07-lam-banh.webp',
  './assets/capy-idle/08-hoc-bai.webp',
  './assets/capy-idle/09-laptop-va-ly.webp',
  './assets/capy-idle/10-chup-anh.webp'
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
