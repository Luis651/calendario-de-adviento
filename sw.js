// ==========================================================================
// sw.js - Service Worker para PWA del Calendario de Adviento (GitHub Pages + iOS)
// ==========================================================================

const CACHE_NAME = 'adviento-pwa-v10';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css?v=5',
  './app.js?v=4',
  './games.js?v=4',
  './daysData.js?v=10',
  './manifest.json',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon.svg'
];

// Instalación: cachear archivos base
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

// Activación: limpiar caches viejas
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Estrategia segura para iPhone Safari y GitHub Pages:
// - NO interceptar peticiones de rango (206) ni archivos de audio/video (.mp3/.mp4)
//   para que Safari en iPhone haga streaming nativo sin cortes ni errores.
// - Network-first con respaldo de caché para HTML, CSS, JS e imágenes.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Dejar pasar directo audios, videos y peticiones HTTP Range (crucial en iOS Safari)
  if (
    event.request.headers.has('range') ||
    /\.(mp3|mp4|m4a|mpeg|webm|mov|ogg)$/i.test(url.pathname)
  ) {
    return;
  }

  // Ignorar peticiones a otros dominios si fallan al cachear (ej. Google Fonts sigue funcionando normal)
  if (url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => caches.match(event.request))
  );
});
