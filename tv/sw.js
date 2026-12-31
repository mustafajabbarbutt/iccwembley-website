/* Keeps a copy of everything on the TV, so the display still works, and still starts, without internet */
const CACHE = 'icc-tv';
const FILES = ['./', 'style.css', 'settings.js', 'adhkar.js', 'app.js', 'tiles.svg', '../prayerData.js', '../images/logo.png', '../images/icon-48.png',
  'fonts/el-messiri-arabic-600-normal.woff2', 'fonts/el-messiri-latin-600-normal.woff2', 'fonts/hanken-grotesk-latin-500-normal.woff2',
  'fonts/hanken-grotesk-latin-600-normal.woff2', 'fonts/scheherazade-new-arabic-600-normal.woff2'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'no-cache'})))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  url.search = '';
  const fresh = (async () => {
    const r = await fetch(url.href, {cache: 'no-cache'});
    // a wifi login page must not replace a real file
    if (r.ok && !r.redirected && !(url.pathname.endsWith('.js') && !/javascript/.test(r.headers.get('content-type'))))
      await (await caches.open(CACHE)).put(url.href, r.clone());
    else throw new Error('not usable');
    return r;
  })();
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith((async () => {
    const saved = await caches.match(url.href);
    if (!saved) return fresh;
    // newest version if it arrives within 4 seconds, otherwise the saved copy
    return Promise.race([fresh.catch(() => saved), new Promise(r => setTimeout(r, 4000, saved))]);
  })());
});
