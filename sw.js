// Garde la page en mémoire pour qu'elle s'ouvre même sans réseau (partager un lien hors connexion doit marcher).
const V = 'carnet-partage-v1', FICHIERS = ['./', './index.html', './manifest.webmanifest', './icone-192.png', './icone-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;          // jamais l'API GitHub
  // La page d'abord depuis le réseau (pour recevoir les mises à jour), sinon la copie gardée. Le paramètre de partage est ignoré pour la copie.
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
