// Cunda (17-dic-2026): la app de noviembre que se guardaba sin conexión está retirada.
// Este service worker solo existe para desinstalar el antiguo en los navegadores que lo tengan:
// borra sus copias guardadas y se da de baja. No intercepta ninguna petición.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.registration.unregister(); }));
});
