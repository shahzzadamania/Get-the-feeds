/* Build-stamped, same-origin cache. No remote APIs or tracking. */
const CACHE = "natashh-replay-__REVISION__";
const ROUTES = new Set([
  "/",
  "/start",
  "/run",
  "/videos",
  "/scripts",
  "/review",
  "/approve",
  "/week",
]);
self.addEventListener("install", (event) =>
  event.waitUntil(
    (async () => {
      const manifest = await (
        await fetch("/offline-manifest.json", { cache: "no-store" })
      ).json();
      const cache = await caches.open(CACHE);
      for (let i = 0; i < manifest.urls.length; i += 6)
        await cache.addAll(manifest.urls.slice(i, i + 6));
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      const older = (await caches.keys()).filter(
        (key) => key.startsWith("natashh-replay-") && key !== CACHE,
      );
      for (const key of older.slice(0, -1)) await caches.delete(key);
      await self.clients.claim();
      for (const client of await self.clients.matchAll())
        client.postMessage("REPLAY_CACHED");
    })(),
  ),
);
self.addEventListener("message", (event) => {
  if (event.data === "CACHE_STATUS") event.source?.postMessage("REPLAY_CACHED");
});
self.addEventListener("fetch", (event) => {
  const request = event.request,
    url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  // Never answer a React Server Component request with an HTML document.
  if (request.headers.get("RSC") === "1") return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const key =
        request.mode === "navigate" && ROUTES.has(url.pathname)
          ? url.pathname
          : url.pathname + url.search;
      const saved = (await cache.match(key)) || (await caches.match(key));
      if (saved) return saved;
      return fetch(request);
    })(),
  );
});
