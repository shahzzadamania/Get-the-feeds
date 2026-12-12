import { readdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
async function files(dir) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory()) result.push(...(await files(path)));
    else result.push(path);
  }
  return result;
}
const routes = [
  "/",
  "/start",
  "/run",
  "/videos",
  "/scripts",
  "/review",
  "/approve",
  "/week",
];
const assets = (await files("public"))
  .filter(
    (path) => !["public/sw.js", "public/offline-manifest.json"].includes(path),
  )
  .map((path) => path.slice(6));
const chunks = (await files(".next/static"))
  .filter((path) => !path.endsWith(".map"))
  .map((path) => path.replace(".next/", "/_next/"));
const revision = createHash("sha256")
  .update(await readFile(".next/BUILD_ID"))
  .update(JSON.stringify(assets))
  .digest("hex")
  .slice(0, 16);
await writeFile(
  "public/offline-manifest.json",
  JSON.stringify({ revision, urls: [...routes, ...assets, ...chunks] }),
);
const worker = await readFile("scripts/offline-worker.js", "utf8");
await writeFile("public/sw.js", worker.replace("__REVISION__", revision));
console.log(
  `Offline manifest: ${routes.length} routes and ${assets.length + chunks.length} local assets`,
);
