// Local preview: node serve.mjs  ->  http://localhost:5190
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const root = path.dirname(fileURLToPath(import.meta.url)), port = Number(process.env.PORT) || 5190;
const type = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };
http.createServer((q, r) => {
  let p = path.normalize(path.join(root, decodeURIComponent(new URL(q.url, "http://x").pathname)));
  if (!p.startsWith(root)) { r.writeHead(403); return r.end(); }
  if (p.endsWith(path.sep)) p += "index.html";
  fs.readFile(p, (e, d) => {
    if (e) { r.writeHead(404); return r.end("Not found"); }
    r.writeHead(200, { "content-type": type[path.extname(p)] || "application/octet-stream", "cache-control": "no-store" });
    r.end(d);
  });
}).listen(port, "127.0.0.1", () => console.log(`portfolio: http://localhost:${port}`));
