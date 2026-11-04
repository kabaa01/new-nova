/* New Nova Sourcing service worker. Bump VERSION to publish an update. */
const VERSION = 'nn-v1';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'offline.html', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];
const API_CACHE = VERSION + '-api', SHELL_CACHE = VERSION + '-shell', MAX_API = 80;
self.addEventListener('install', e => { e.waitUntil(caches.open(SHELL_CACHE).then(c => c.addAll(SHELL))); });   // the new version waits until the person taps Reload
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf(VERSION) !== 0).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
function timeout(p, ms) { return new Promise((res, rej) => { const t = setTimeout(() => rej(new Error('timeout')), ms); p.then(v => { clearTimeout(t); res(v); }, e => { clearTimeout(t); rej(e); }); }); }
async function trim(name, max) { const c = await caches.open(name), ks = await c.keys(); for (let i = 0; i < ks.length - max; i++) await c.delete(ks[i]); }
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;                                          // orders, sign-ups and requests always go straight to the network
  if (req.mode === 'navigate' && url.origin === location.origin) {            // pages: network first, then the saved app, then the offline page
    e.respondWith(timeout(fetch(req), 4000).then(r => { if (r.ok) caches.open(SHELL_CACHE).then(c => c.put('index.html', r.clone())); return r; })
      .catch(() => caches.match('index.html').then(r => r || caches.match('offline.html'))));
    return;
  }
  if (url.origin === location.origin) {                                       // app files: answer from the cache, refresh in the background
    e.respondWith(caches.match(req).then(hit => { const net = fetch(req).then(r => { if (r.ok) caches.open(SHELL_CACHE).then(c => c.put(req, r.clone())); return r; }).catch(() => hit); return hit || net; }));
    return;
  }
  if (url.searchParams.has('fn')) {                                           // read-only API calls: network first, saved copy when offline
    e.respondWith(timeout(fetch(req), 6000).then(r => { if (r.ok) { const copy = r.clone(); caches.open(API_CACHE).then(c => c.put(req, copy).then(() => trim(API_CACHE, MAX_API))); } return r; })
      .catch(() => caches.match(req).then(r => r || new Response(JSON.stringify({ ok: false, error: 'You are offline.' }), { headers: { 'Content-Type': 'application/json' } }))));
  }
});
