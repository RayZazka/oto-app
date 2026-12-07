// Service worker sederhana: cache-first untuk semua aset aplikasi agar bisa dipakai offline.
// Naikkan CACHE_VERSION setiap kali Anda merilis perubahan.
const CACHE_VERSION = 'oto-v1';
const ASSETS = [
  './', './index.html', './app.css', './app.js', './manifest.webmanifest',
  './vendor/lucide.min.js', './fonts/fonts.css',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_VERSION).then(async (cache) => {
      await cache.addAll(ASSETS);
      // Font diambil dari fonts.css agar daftar file tidak perlu ditulis manual.
      try {
        const css = await (await fetch('./fonts/fonts.css')).text();
        const files = [...css.matchAll(/url\('([^']+\.woff2)'\)/g)].map((m) => './fonts/' + m[1]);
        await cache.addAll(files);
      } catch (err) {}
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE_VERSION).then((c) => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
