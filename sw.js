const CACHE = 'unstableleaks-2.0.4';
const SHELL = [
  '/index.html',
  '/style.css',
  '/app.js',
  '/data.js',
  '/model.js',
  '/play.js',
  '/play-model.js',
  '/play.css',
  '/manifest.webmanifest',
  '/assets/icon.svg',
  '/assets/valley.svg',
  '/assets/geist.woff2',
  '/assets/pixelify-sans.woff2',
];
self.addEventListener('install', (e) =>
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(SHELL))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith('unstableleaks-') && k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener('fetch', (e) => {
  const req = e.request,
    url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const key = req.mode === 'navigate' ? '/index.html' : url.pathname;
  if (!SHELL.includes(key)) return;
  e.respondWith(
    (async () => {
      const c = await caches.open(CACHE);
      try {
        const r = await fetch(req);
        if (!r.ok) return (await c.match(req)) || r;
        if (req.mode !== 'navigate' && url.pathname.endsWith('.js') && !/(javascript|ecmascript)/i.test(r.headers.get('content-type') || '')) return (await c.match(req)) || r;
        if (req.mode !== 'navigate') await c.put(req, r.clone()).catch(() => {});
        return r;
      } catch {
        return (await c.match(req)) || (req.mode === 'navigate' ? await c.match('/index.html') : undefined) || Response.error();
      }
    })(),
  );
});
