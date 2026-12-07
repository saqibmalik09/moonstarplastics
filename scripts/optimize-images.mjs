/**
 * Build-time image pipeline (runs automatically via `prebuild`).
 *
 * Reads whatever you dropped into /public/images (factory-1.jpg … factory-5.jpg)
 * and writes responsive WebP copies into /public/images/generated, plus a
 * 1200x630 Open Graph image at /public/og.jpg.
 *
 * The result is recorded in src/config/image-manifest.json, which the page
 * imports. If the folder is empty — or sharp is unavailable — the manifest is
 * written empty and the site renders tidy branded placeholders instead of
 * broken images. The build never fails because of missing photos.
 */

import { mkdir, readdir, writeFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, "public", "images");
const outDir = path.join(sourceDir, "generated");
const manifestPath = path.join(root, "src", "config", "image-manifest.json");

const WIDTHS = [480, 768, 1200, 1600];
const SOURCE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

async function writeManifest(data) {
  await mkdir(path.dirname(manifestPath), { recursive: true });
  await writeFile(manifestPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

async function main() {
  const empty = { generatedAt: new Date().toISOString(), ogImage: null, images: {} };

  if (!existsSync(sourceDir)) {
    await mkdir(sourceDir, { recursive: true });
    console.log("[images] /public/images is missing — created it. Add factory-1.jpg … factory-5.jpg.");
    await writeManifest(empty);
    return;
  }

  const files = (await readdir(sourceDir, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && SOURCE_EXT.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

  if (files.length === 0) {
    console.log("[images] No source images found in /public/images — placeholders will be shown.");
    await writeManifest(empty);
    return;
  }

  let sharp;
  try {
    ({ default: sharp } = await import("sharp"));
  } catch {
    console.warn("[images] sharp is not installed — skipping optimisation, placeholders will be shown.");
    await writeManifest(empty);
    return;
  }

  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  const images = {};
  let ogImage = null;

  for (const file of files) {
    const base = path.basename(file, path.extname(file));
    const absolute = path.join(sourceDir, file);

    let meta;
    try {
      meta = await sharp(absolute).metadata();
    } catch (error) {
      console.warn(`[images] Could not read ${file} — skipped. (${error.message})`);
      continue;
    }

    const srcWidth = meta.width ?? 0;
    const srcHeight = meta.height ?? 0;
    if (!srcWidth || !srcHeight) {
      console.warn(`[images] ${file} has no readable dimensions — skipped.`);
      continue;
    }

    const targets = WIDTHS.filter((w) => w <= srcWidth);
    if (targets.length === 0) targets.push(srcWidth);
    if (!targets.includes(srcWidth) && srcWidth < Math.max(...WIDTHS)) targets.push(srcWidth);

    const variants = [];
    for (const width of [...new Set(targets)].sort((a, b) => a - b)) {
      const name = `${base}-${width}.webp`;
      await sharp(absolute)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 72, effort: 5 })
        .toFile(path.join(outDir, name));
      variants.push({ width, src: `/images/generated/${name}` });
    }

    const largest = variants[variants.length - 1];
    images[base] = {
      src: largest.src,
      width: largest.width,
      height: Math.round((largest.width * srcHeight) / srcWidth),
      srcSet: variants.map((v) => `${v.src} ${v.width}w`).join(", "),
      aspectRatio: Number((srcWidth / srcHeight).toFixed(4)),
    };

    if (!ogImage) {
      await sharp(absolute)
        .rotate()
        .resize({ width: 1200, height: 630, fit: "cover", position: "centre" })
        .jpeg({ quality: 80, progressive: true, mozjpeg: true })
        .toFile(path.join(root, "public", "og.jpg"));
      ogImage = "/og.jpg";
    }

    console.log(`[images] ${file} -> ${variants.length} WebP sizes`);
  }

  await writeManifest({ generatedAt: new Date().toISOString(), ogImage, images });
  console.log(`[images] Done. ${Object.keys(images).length} image(s) ready.`);
}

main().catch(async (error) => {
  // Never block a deploy because of an image problem.
  console.warn(`[images] Optimisation failed, continuing with placeholders: ${error.message}`);
  await writeManifest({ generatedAt: new Date().toISOString(), ogImage: null, images: {} });
});
