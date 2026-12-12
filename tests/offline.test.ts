import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const worker = readFileSync(
  new URL("../scripts/offline-worker.js", import.meta.url),
  "utf8",
);
const rangeResponse: (response: Response, range: string) => Promise<Response> =
  runInNewContext(`${worker}\nrangeResponse`, {
    self: { addEventListener() {} },
    Response,
    Headers,
  });
const film = () =>
  new Response("0123456789", { headers: { "Content-Type": "video/mp4" } });
test("cached media serves the exact partial response Safari needs", async () => {
  const response = await rangeResponse(film(), "bytes=2-5");
  assert.equal(response.status, 206);
  assert.equal(response.headers.get("Content-Range"), "bytes 2-5/10");
  assert.equal(response.headers.get("Content-Length"), "4");
  assert.equal(response.headers.get("Content-Type"), "video/mp4");
  assert.equal(await response.text(), "2345");
  assert.equal(await (await rangeResponse(film(), "bytes=-3")).text(), "789");
  assert.equal(await (await rangeResponse(film(), "bytes=8-")).text(), "89");
  assert.equal((await rangeResponse(film(), "bytes=20-")).status, 416);
});
