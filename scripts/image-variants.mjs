// Pre-sized WebP variants for next/image.
//
// The site uses a custom image loader (src/lib/image-loader.ts) instead of Vercel Image
// Optimization. That service has a monthly quota shared by every project on the Vercel
// account; once it runs out, uncached /_next/image requests fail and browsers show a broken
// image (a "?" in Safari). Serving these static files avoids that entirely.
//
// Runs before `next dev` and `next build`. It scans src/ for "/images/..." literals, writes
// public/_img/<path>.<hash>-<width>.webp and the manifest the loader reads. Files that are
// already up to date are skipped, so repeated runs are fast.
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const srcDir = path.join(root, "src");
const publicDir = path.join(root, "public");
const outDir = path.join(publicDir, "_img");
const manifestPath = path.join(srcDir, "lib", "image-variants.generated.json");

// Keep in sync with images.imageSizes + images.deviceSizes in next.config.ts.
const WIDTHS = [128, 256, 384, 640, 828, 1200, 1920];
// Gallery slides and CV pages are already pre-sized and rendered with `unoptimized`.
const SKIP = [/^\/images\/projects\/gallery\//, /^\/images\/cv\//];

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : [full];
    }),
  );
  return files.flat();
}

const sources = new Set();
for (const file of await walk(srcDir)) {
  if (!/\.(ts|tsx)$/.test(file)) continue;
  const text = await fs.readFile(file, "utf8");
  for (const match of text.matchAll(/["'`](\/images\/[^"'`$\s]+?\.(?:png|jpe?g|webp))["'`]/gi)) {
    if (!SKIP.some((rule) => rule.test(match[1]))) sources.add(match[1]);
  }
}

await fs.mkdir(outDir, { recursive: true });
const manifest = {};
const wanted = new Set();
let written = 0;

for (const src of [...sources].sort()) {
  const input = path.join(publicDir, decodeURIComponent(src));
  let buffer;
  try {
    buffer = await fs.readFile(input);
  } catch {
    console.warn(`image-variants: missing ${src}`);
    continue;
  }
  const hash = createHash("sha1").update(buffer).digest("hex").slice(0, 8);
  const { width: sourceWidth = 0 } = await sharp(buffer).metadata();
  const widths = WIDTHS.filter((width) => width < sourceWidth);
  widths.push(Math.min(sourceWidth, WIDTHS.at(-1)));
  const base = src.replace(/\.[a-z0-9]+$/i, "");

  for (const width of [...new Set(widths)]) {
    const relative = `${base}.${hash}-${width}.webp`;
    const output = path.join(outDir, relative);
    wanted.add(output);
    try {
      await fs.access(output);
      continue;
    } catch {}
    await fs.mkdir(path.dirname(output), { recursive: true });
    await sharp(buffer).resize({ width }).webp({ quality: 80, effort: 5 }).toFile(output);
    written += 1;
  }
  manifest[src] = { hash, widths: [...new Set(widths)].sort((a, b) => a - b) };
}

// Remove variants of images that changed or are no longer referenced.
let removed = 0;
for (const file of await walk(outDir)) {
  if (!wanted.has(file)) {
    await fs.rm(file);
    removed += 1;
  }
}

await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(
  `image-variants: ${Object.keys(manifest).length} images, ${written} written, ${removed} removed`,
);
