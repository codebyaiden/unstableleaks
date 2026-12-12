// Keep cached modules and their HTML in the same release.
const VERSION = '2.0.37';
const CACHE = 'unstableleaks-' + VERSION;
const SHELL = [
  '/index.html',
  '/style.css',
  '/app.js',
  '/data.js',
  '/model.js',
  '/manifest.webmanifest',
  '/assets/icon.svg',
  '/assets/valley.svg',
  '/assets/geist.woff2',
  '/assets/pixelify-sans.woff2',
];
const versioned = path => /\.(?:js|css)$/.test(path) ? path + '?v=' + VERSION : path;
const FILES = SHELL.map(versioned);
function valid(response, path) {
  if (!response.ok) return false;
  const type = response.headers.get('content-type') || '';
  if (/\.js$/.test(path)) return /javascript|ecmascript/i.test(type);
  if (/\.css$/.test(path)) return /text\/css/i.test(type);
  if (/\.html$/.test(path)) return /text\/html/i.test(type);
  if (/\.svg$/.test(path)) return /image\/svg\+xml/i.test(type);
  return !/text\/html/i.test(type);
}
self.addEventListener('install', e => e.waitUntil((async () => {
  const entries = await Promise.all(SHELL.map(async path => {
    const key = versioned(path);
    const response = await fetch(key, {cache: 'reload'});
    if (!valid(response, path)) throw Error('Invalid shell asset: ' + path);
    if (path === '/index.html' && !(await response.clone().text()).includes('/app.js?v=' + VERSION))
      throw Error('Release mismatch');
    return [key, response];
  }));
  const cache = await caches.open(CACHE);
  await Promise.all(entries.map(([key, response]) => cache.put(key, response)));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(k => k.startsWith('unstableleaks-') && k !== CACHE);
  await Promise.all(old.map(k => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(req, {cache: 'no-cache'});
        if (response.status < 500) return response;
        return (await cache.match('/index.html')) || response;
      } catch {
        return (await cache.match('/index.html')) || Response.error();
      }
    })());
    return;
  }
  const key = url.pathname + url.search;
  if (!FILES.includes(key)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(key)) || fetch(req);
  })());
});
