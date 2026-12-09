/**
 * Generates the WebP variants that src/lib/image-loader.ts points to.
 * Runs after `next build` (see "build" in package.json):
 *
 *   public/images/projects/x/cover.png  →  out/_img/images/projects/x/cover.<width>.webp
 *
 * One file per width in src/lib/image-widths.ts, never upscaled. Results are cached in
 * node_modules/.cache/wolo-images, so only new or changed images are processed again.
 */
import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const outDir = path.join(root, "out");
const cacheDir = path.join(root, "node_modules", ".cache", "wolo-images");
const SOURCES = ["images", "brand"];
const RASTER = /\.(png|jpe?g|webp)$/i;
const QUALITY = 80;

async function widths() {
  const src = await readFile(path.join(root, "src", "lib", "image-widths.ts"), "utf8");
  const all = [...src.matchAll(/=\s*\[([\d,\s]+)\]/g)].flatMap((m) => m[1].split(",").map(Number));
  if (!all.length) throw new Error("No widths found in src/lib/image-widths.ts");
  return [...new Set(all)].sort((a, b) => a - b);
}

async function* walk(dir) {
  if (!existsSync(dir)) return;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (RASTER.test(entry.name)) yield full;
  }
}

async function processImage(file, list) {
  const rel = path.relative(publicDir, file).replace(/\\/g, "/").replace(RASTER, "");
  const info = await stat(file);
  const key = createHash("sha1").update(`${rel}:${info.size}:${info.mtimeMs}:${QUALITY}`).digest("hex").slice(0, 12);
  let made = 0;
  for (const w of list) {
    const name = `${rel}.${w}.webp`;
    const cached = path.join(cacheDir, key, name);
    const target = path.join(outDir, "_img", name);
    if (!existsSync(cached)) {
      await mkdir(path.dirname(cached), { recursive: true });
      await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 5 }).toFile(cached);
      made++;
    }
    await mkdir(path.dirname(target), { recursive: true });
    await copyFile(cached, target);
  }
  return made;
}

async function main() {
  if (!existsSync(path.join(outDir, "index.html"))) {
    throw new Error("out/ is missing: run `next build` first (npm run build does both).");
  }
  const list = await widths();
  const files = [];
  for (const dir of SOURCES) for await (const f of walk(path.join(publicDir, dir))) files.push(f);

  const started = Date.now();
  let generated = 0;
  let next = 0;
  // A few images at a time: sharp already uses several threads per image.
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (next < files.length) {
        const file = files[next++];
        try {
          const made = await processImage(file, list);
          generated += made;
        } catch (error) {
          throw new Error(`Could not process ${path.relative(root, file)}: ${error.message}`);
        }
      }
    }),
  );
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  console.log(`Images: ${files.length} sources × ${list.length} widths → out/_img (${generated} generated, rest from cache) in ${secs}s`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
