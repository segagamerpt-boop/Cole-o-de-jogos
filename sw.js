/* Service Worker — Coleção de Jogos (PWA) */
const CACHE = 'colecao-v3';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'capas-v1').map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  /* same-origin: cache-first com fallback para o shell */
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(req, { ignoreSearch: true }).then(c => c || fetch(req).then(r => {
        if (r.ok) {
          const cp = r.clone();
          caches.open(CACHE).then(ca => ca.put(req, cp)).catch(() => {});
        }
        return r;
      }).catch(() => caches.match('./index.html')))
    );
    return;
  }

  /* capas da Wikipédia: cache runtime com limite */
  if (url.hostname === 'upload.wikimedia.org') {
    e.respondWith(
      caches.open('capas-v1').then(async ca => {
        const c = await ca.match(req);
        if (c) return c;
        const r = await fetch(req);
        if (r.ok) {
          const cp = r.clone();
          try {
            const keys = await ca.keys();
            if (keys.length > 120) await ca.delete(keys[0]);
            await ca.put(req, cp);
          } catch (err) {}
        }
        return r;
      }).catch(() => fetch(req))
    );
  }
  /* restantes pedidos cross-origin: apenas rede */
});
