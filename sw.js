// Офлайн: свои файлы кладём в кэш при установке; шрифты и модуль распознавания — после первой загрузки.
const APP = 'gbd-7c819315', EXT = 'gbd-ext';
const FILES = ['./', 'index.html', 'app.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net', 'tessdata.projectnaptha.com'];
self.addEventListener('install', e => e.waitUntil(caches.open(APP).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== APP && k !== EXT).map(k => caches.delete(k))))));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const own = u.origin === location.origin;
  if (!own && !HOSTS.includes(u.hostname)) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: own }).then(hit => hit || fetch(e.request).then(r => {
    if (!own && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(EXT).then(c => c.put(e.request, copy)); }
    return r;
  })));
});
