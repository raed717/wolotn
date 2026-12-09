/**
 * Works around a Next.js static-export bug on Windows (seen with 16.5.0).
 *
 * For each page, the client router prefetches segment files named like
 *   out/en/about/__next.$d$lang.about.__PAGE__.txt
 * but `next export` builds that name with path.relative(), which uses "\" on Windows,
 * so it writes the nested file out/en/about/__next.$d$lang/about/__PAGE__.txt instead.
 * Prefetches then 404 and navigation falls back to slower full-page data requests.
 *
 * This moves every nested file to the flat name the client asks for. On Linux/macOS
 * builds there is nothing to move and the script does nothing.
 */
import { readdir, rename, rm, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "out");

async function filesUnder(dir, prefix = []) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const parts = [...prefix, entry.name];
    if (entry.isDirectory()) found.push(...(await filesUnder(path.join(dir, entry.name), parts)));
    else found.push(parts);
  }
  return found;
}

async function walk(dir) {
  let moved = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (!entry.name.startsWith("__next.")) {
      moved += await walk(full);
      continue;
    }
    for (const parts of await filesUnder(full)) {
      const target = path.join(dir, [entry.name, ...parts].join("."));
      if (existsSync(target)) throw new Error(`Refusing to overwrite ${path.relative(outDir, target)}`);
      await rename(path.join(full, ...parts), target);
      moved++;
    }
    await rm(full, { recursive: true });
  }
  return moved;
}

if (!existsSync(outDir) || !(await stat(outDir)).isDirectory()) {
  console.error("out/ is missing: run `next build` first.");
  process.exit(1);
}
const moved = await walk(outDir);
console.log(moved ? `Segment files: ${moved} renamed to their flat names` : "Segment files: already flat");
