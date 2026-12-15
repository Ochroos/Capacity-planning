// Capacity service worker: the app opens instantly and works offline.
// Strategy: serve from cache first, refresh the cache in the background.
const CACHE = 'capacity-shell-v6';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const refresh = fetch(req)
        .then((res) => { if (res && res.ok) cache.put(req, res.clone()); return res; })
        .catch(() => cached);
      return cached || refresh;
    })
  );
});

// Tapping a reminder notification, or one of its Snooze buttons.
self.addEventListener('notificationclick', (event) => {
  const n = event.notification, data = n.data || {}, m = /^snooze(\d+)$/.exec(event.action || '');
  n.close();
  event.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (list.length) {
      const c = list[0];
      c.postMessage(m ? { type: 'snooze', inst: data.inst, minutes: parseInt(m[1], 10) } : { type: 'open', inst: data.inst });
      if (!m) { try { await c.focus(); } catch (e) {} }
      return;
    }
    const q = m ? `?snooze=${m[1]}&inst=${encodeURIComponent(data.inst || '')}` : '';
    await self.clients.openWindow('./' + q);
  })());
});
