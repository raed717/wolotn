/**
 * Serves out/ locally the way public/.htaccess makes Apache serve it on the hosting:
 * language redirect on "/", clean URLs (/fr/projects → fr/projects.html), no trailing
 * slash, 404.html for missing pages. PHP does not run here: the contact form answers
 * "unavailable", which shows the fallback message with the e-mail address.
 *
 *   npm run build && npm run preview     →  http://localhost:4173
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const port = Number(process.env.PORT ?? 4173);
const LOCALES = ["fr", "en", "it"];
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

if (!existsSync(path.join(root, "index.html"))) {
  console.error("out/ is missing: run `npm run build` first.");
  process.exit(1);
}

const isFile = (p) => existsSync(p) && statSync(p).isFile();

function language(req) {
  const saved = /(?:^|;\s*)wolo_locale=(fr|en|it)(?:;|$)/.exec(req.headers.cookie ?? "")?.[1];
  if (saved) return saved;
  for (const part of (req.headers["accept-language"] ?? "").split(",")) {
    const code = part.trim().slice(0, 2).toLowerCase();
    if (LOCALES.includes(code)) return code;
  }
  return "fr";
}

function send(res, status, file, headers = {}) {
  const stream = createReadStream(file);
  stream.on("open", () => {
    res.writeHead(status, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream", ...headers });
    stream.pipe(res);
  });
  // out/ rebuilt while serving: answer 503 instead of crashing.
  stream.on("error", () => {
    if (!res.headersSent) res.writeHead(503, { "Content-Type": "text/plain" });
    res.end("out/ is being rebuilt, try again.");
  });
}

function redirect(res, status, location) {
  res.writeHead(status, { Location: location, Vary: "Accept-Language, Cookie" });
  res.end();
}

createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = decodeURIComponent(url.pathname);

  if (pathname === "/api/contact.php") {
    res.writeHead(503, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ error: "unavailable" }));
  }
  if (pathname === "/") return redirect(res, 302, `/${language(req)}${url.search}`);
  if (pathname.endsWith(".html") && pathname !== "/404.html") {
    return redirect(res, 301, pathname.replace(/(index)?\.html$/, "").replace(/\/$/, "") || "/");
  }

  const file = path.join(root, pathname);
  if (!file.startsWith(root)) return send(res, 404, path.join(root, "404.html"));
  if (isFile(file)) return send(res, 200, file);
  if (pathname.endsWith("/")) return redirect(res, 301, pathname.slice(0, -1) + url.search);
  if (isFile(`${file}.html`)) return send(res, 200, `${file}.html`);
  return send(res, 404, path.join(root, "404.html"));
}).listen(port, () => console.log(`Static export served at http://localhost:${port}`));
