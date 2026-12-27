// Retire the earlier offline shell without touching game saves or other sites.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await caches.delete('tales-blaue-adria-v29');
  await self.clients.claim();
  await self.registration.unregister();
})()));
