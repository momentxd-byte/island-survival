// 夢幻島嶼 v1.1.0 offline cache: first load online, then playable offline.
const CACHE = 'dream-island-v1.1.0';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon.svg'];
const CDN = ['https://unpkg.com/three@0.160.0/build/three.module.js'];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    // Cache the Three.js module too; ignore failures so install never blocks play.
    await Promise.allSettled(CDN.map((u) => cache.add(u)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(e.request, { ignoreSearch: true });
    if (hit) {
      // Stale-while-revalidate so online players still get updates.
      e.waitUntil(fetch(e.request).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) return cache.put(e.request, res.clone());
      }).catch(() => {}));
      return hit;
    }
    try {
      const res = await fetch(e.request);
      if (res && (res.ok || res.type === 'opaque')) cache.put(e.request, res.clone());
      return res;
    } catch (err) {
      if (e.request.mode === 'navigate') {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
      }
      throw err;
    }
  })());
});
