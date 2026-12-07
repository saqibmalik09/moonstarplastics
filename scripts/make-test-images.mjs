/**
 * TEMPORARY helper — generates placeholder JPGs so the image pipeline can be
 * tested before the real factory photos exist. Delete the generated files (and
 * this script) once you add factory-1.jpg … factory-5.jpg.
 *
 * Usage: node scripts/make-test-images.mjs
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "images");
const colours = ["#17498f", "#1e5bb8", "#0a1f3d", "#b45309", "#2e6fd8"];

for (const [i, colour] of colours.entries()) {
  await sharp({
    create: { width: 1800, height: 1200, channels: 3, background: colour },
  })
    .jpeg({ quality: 82 })
    .toFile(path.join(dir, `factory-${i + 1}.jpg`));
  console.log(`made factory-${i + 1}.jpg`);
}
