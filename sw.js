// Offline support: cache the app shell and all bundled missions on install.
const VERSION = 'wiow-v1.1.0';
const SHELL = [
  './', './index.html', './styles.css', './manifest.webmanifest',
  './js/app.js', './js/engine.js', './js/matcher.js', './js/voice.js', './js/audio.js', './js/profile.js', './js/worldpath.js',
  './js/missions/index.js', './js/missions/m1-diamond.js', './js/missions/m2-train.js', './js/missions/m3-pharaoh.js', './js/missions/m4-tokyo.js', './js/missions/m5-leonardo.js',
  './assets/icon.svg', './assets/icon-192.png', './assets/icon-512.png', './assets/icon-180.png',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.pathname.startsWith('/api/')) return;
  // fonts: cache on first use
  if (url.hostname.includes('fonts.g')) {
    e.respondWith(caches.open(VERSION).then(async c => (await c.match(e.request)) || fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; }).catch(() => new Response('', { status: 504 }))));
    return;
  }
  if (url.origin !== location.origin) return;
  // stale-while-revalidate for the app itself
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
