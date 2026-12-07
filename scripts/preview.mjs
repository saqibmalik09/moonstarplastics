/**
 * Minimal static file server for checking the exported `out/` folder locally.
 * `npm run preview` then open http://localhost:4321
 */
import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const port = Number(process.env.PORT || 4321);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".md": "text/markdown; charset=utf-8",
};

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]).replace(/^\/+/, "");
  const candidate = path.join(root, clean);
  if (!candidate.startsWith(root)) return null;
  if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  for (const suffix of ["index.html", ".html"]) {
    const withSuffix = suffix === "index.html" ? path.join(candidate, suffix) : `${candidate}${suffix}`;
    if (existsSync(withSuffix) && statSync(withSuffix).isFile()) return withSuffix;
  }
  return null;
}

createServer((req, res) => {
  const file = resolveFile(req.url || "/") ?? path.join(root, "404.html");
  const type = TYPES[path.extname(file).toLowerCase()] ?? "application/octet-stream";
  res.writeHead(existsSync(file) ? 200 : 404, { "content-type": type });
  if (existsSync(file)) createReadStream(file).pipe(res);
  else res.end("Not found");
}).listen(port, () => console.log(`Preview running on http://localhost:${port}`));
