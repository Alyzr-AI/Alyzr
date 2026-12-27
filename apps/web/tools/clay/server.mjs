// Serves the renderer and writes the pictures it makes into public/assets/clay.
// Run: node server.mjs, then open http://localhost:4321
import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "../../public/assets/clay");
const files = { "/": ["render.html", "text/html"], "/scene.glsl": ["scene.glsl", "text/plain"], "/films.js": ["films.js", "text/javascript"], "/shots.js": ["shots.js", "text/javascript"], "/eras.js": ["eras.js", "text/javascript"] };

createServer(async (req, res) => {
  const url = req.url.split("?")[0];
  const name = url.match(/^\/save\/([a-z0-9-]+\.(?:webp|mp4))$/)?.[1];
  if (req.method === "POST" && name) {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    await mkdir(out, { recursive: true });
    await writeFile(path.join(out, name), Buffer.concat(chunks));
    return res.end("saved");
  }
  if (req.method === "POST" && url === "/note") {
    for await (const c of req) console.log(String(c));
    return res.end();
  }
  const file = files[url];
  if (!file) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": file[1], "cache-control": "no-store" }).end(await readFile(path.join(here, file[0])));
}).listen(4321, "127.0.0.1", () => console.log("http://localhost:4321"));
