
const CACHE_PREFIX = 'ajedrez-' + self.registration.scope + '-';
const CACHE = CACHE_PREFIX + 'b02b1c73a118';
const ASSETS = ["assets/index-0xVYbYMd.js","assets/dm-sans-latin-ext-wght-normal-BOFOeGcA.woff2","assets/dm-sans-latin-wght-normal-Xz1IZZA0.woff2","assets/engine.worker-B_gdPHCo.js","assets/index-BhNYsBy0.css","assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","assets/manrope-greek-wght-normal-DYTlBpHj.woff2","assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2","index.html","favicon.svg","manifest.webmanifest","./"];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  const cached = () => caches.open(CACHE);
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => cached().then(cache => cache.match(new URL('index.html', self.registration.scope)))));
    return;
  }
  event.respondWith(cached().then(cache => cache.match(event.request, { ignoreVary: true })).then(response => response || fetch(event.request)));
});
