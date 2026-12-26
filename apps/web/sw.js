// 옛 사이트의 sw.js 자리에 둔다. 옛 서비스 워커를 대신해 켜진 뒤 캐시를 지우고, 열려 있는 옛 화면을 새 주소로 보내고, 스스로 사라진다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) await caches.delete(name);
      await self.clients.claim();
      for (const client of await self.clients.matchAll({ type: 'window' })) {
        const { pathname, search } = new URL(client.url);
        await client.navigate(`https://lawbot-public.vercel.app${pathname}${search}`).catch(() => {});
      }
      await self.registration.unregister();
    })(),
  );
});
