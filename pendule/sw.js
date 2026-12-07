/* Garde la pendule pour l’ouvrir sans Internet.
   Tous les chemins sont relatifs : posée dans /pendule/, elle ne garde que /pendule/ (sa portée).
   Réseau d’abord (toujours la dernière version), la copie gardée si le réseau manque. */
const BOITE = 'eperon-pendule-v6';
const FICHIERS = [
  './',
  'index.html',
  'pendule.css',
  'pendule.js',
  'sons.js',
  'manifest.webmanifest',
  'eperon-tour.png',
  'eperon-logo.png',
  'icone-64.png',
  'icone-180.png',
  'icone-192.png',
  'icone-512.png',
  'icone-masquable-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(BOITE).then((b) => b.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((c) => c.startsWith('eperon-pendule-') && c !== BOITE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((rep) => {
        if (rep.ok) { const copie = rep.clone(); caches.open(BOITE).then((b) => b.put(e.request, copie)); }
        return rep;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then((gardee) => gardee || (e.request.mode === 'navigate' ? caches.match('./') : null))
        .then((rep) => rep || Response.error())),
  );
});
