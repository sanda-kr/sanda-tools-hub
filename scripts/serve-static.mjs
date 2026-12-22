/** Serves out/ under the base path for local preview: node scripts/serve-static.mjs [--port=4310] */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const out = path.resolve(fileURLToPath(new URL("../out/", import.meta.url)));
const base = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const port = Number(process.argv.find(a => a.startsWith("--port="))?.slice(7) || 4310);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2" };

createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (base && !(p === base || p.startsWith(base + "/"))) { res.writeHead(404).end("Not under base path"); return; }
  p = p.slice(base.length) || "/";
  let file = path.join(out, p);
  if (!file.startsWith(out)) { res.writeHead(403).end(); return; }
  try { if ((await stat(file)).isDirectory()) file = path.join(file, "index.html"); } catch { /* fall through */ }
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/html; charset=utf-8" }).end(await readFile(path.join(out, "404.html")).catch(() => "Not found"));
  }
}).listen(port, () => console.log(`Serving ${out} at http://localhost:${port}${base}/`));
