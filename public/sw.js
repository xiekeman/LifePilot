// LifePilot Service Worker — CDN 缓存 + 离线访问
const CACHE_NAME = 'lifepilot-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  'https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.3.1/dist/index.global.js',
  'https://unpkg.com/lucide@1.8.0/dist/umd/lucide.min.js',
  'https://unpkg.com/vue@3.4.38/dist/vue.global.prod.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
      .catch((err) => console.warn('[SW] install cache failed:', err))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // 只处理同源和已知 CDN 请求
  const url = new URL(req.url);
  const isSameOrigin = url.origin === location.origin;
  const isCDN = url.hostname.includes('cdn.jsdelivr') || url.hostname.includes('unpkg');
  if (!isSameOrigin && !isCDN) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) {
        // 后台更新缓存
        fetch(req).then((resp) => {
          if (resp && resp.ok) {
            caches.open(CACHE_NAME).then((cache) => cache.put(req, resp));
          }
        }).catch(() => {});
        return cached;
      }
      return fetch(req).then((response) => {
        if (response && response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return response;
      }).catch(() => {
        // 离线 fallback：返回 index.html
        if (req.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Response('', { status: 504, statusText: 'Offline' });
      });
    })
  );
});
