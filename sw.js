/* Blind Tech Raj service worker.
   Keeps the page shell so pages open fast and never show a browser offline error.
   Pages are fetched from the network first, so edits to the site show up; the cached
   copy is only used when the network is unavailable.

   Cache names: this worker owns everything starting with "btr-site-".
   The music player has its own worker and its own "btr-player-" caches, which this
   worker must never delete. */

const CACHE = 'btr-site-v2';

const SHELL = [
  '/',
  '/tools/',
  '/tools/location/',
  '/assets/site.css',
  '/manifest.webmanifest',
  '/favicon.ico',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-192.png',
  '/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // One URL at a time, so a single failure does not abort the install.
    await Promise.all(SHELL.map((url) =>
      cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
    ));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // Only clear this site's older caches. The player's caches stay.
    await Promise.all(keys
      .filter((k) => k !== CACHE && k.startsWith('btr-site'))
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Only this site. YouTube links and anything else goes straight to the network.
  if (url.origin !== self.location.origin) return;

  // The music player is a separate app with its own worker and scope.
  if (url.pathname.startsWith('/tools/player/')) return;

  const accept = request.headers.get('accept') || '';
  if (request.mode === 'navigate' || accept.includes('text/html')) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request);
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE);
          cache.put(request, fresh.clone());
        }
        return fresh;
      } catch (error) {
        const cached = await caches.match(request);
        if (cached) return cached;
        return new Response('You are offline and this page is not saved yet.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const fresh = await fetch(request);
      if (fresh && fresh.ok && fresh.type === 'basic') {
        const cache = await caches.open(CACHE);
        cache.put(request, fresh.clone());
      }
      return fresh;
    } catch (error) {
      return new Response('', { status: 504 });
    }
  })());
});
