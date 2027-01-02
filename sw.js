// Network-first: online loads always get the latest files; the cache is the offline fallback.
const CACHE = 'grocery-v21';
// The page can't start without the Firebase files; keep their version in step with grocery.html.
const FIREBASE = 'https://www.gstatic.com/firebasejs/';
const SHELL = ['./', 'grocery.html', 'list.js', 'translate.js', 'orders.js', 'icons.js', 'products.js', 'sync.js', 'manifest.webmanifest', 'icon.svg',
  ...['app', 'auth', 'firestore', 'functions'].map(f => `${FIREBASE}10.13.2/firebase-${f}.js`)];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  // Only the app's own files and the Firebase code; Firebase data requests go straight to the network.
  const { url, method } = e.request;
  if (method !== 'GET' || (new URL(url).origin !== location.origin && !url.startsWith(FIREBASE))) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.status === 200) {
          const copy = res.clone(); // clone before the page starts reading the body
          e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
