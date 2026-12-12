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
// Safari requests small byte ranges even for an already-cached hero film.
async function rangeResponse(response, range) {
  const bytes = await response.arrayBuffer();
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  const size = bytes.byteLength;
  const invalid = () =>
    new Response(null, {
      status: 416,
      headers: { "Content-Range": `bytes */${size}` },
    });
  if (!match || (!match[1] && !match[2])) return invalid();
  const start = match[1]
    ? Number(match[1])
    : Math.max(0, size - Number(match[2]));
  const end = match[1]
    ? match[2]
      ? Math.min(Number(match[2]), size - 1)
      : size - 1
    : size - 1;
  if (
    !Number.isSafeInteger(start) ||
    !Number.isSafeInteger(end) ||
    start < 0 ||
    start >= size ||
    end < start
  )
    return invalid();
  const headers = new Headers(response.headers);
  headers.set("Accept-Ranges", "bytes");
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  headers.delete("Content-Encoding");
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}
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
      if (saved)
        return request.headers.has("range")
          ? rangeResponse(saved, request.headers.get("range"))
          : saved;
      return fetch(request);
    })(),
  );
});
