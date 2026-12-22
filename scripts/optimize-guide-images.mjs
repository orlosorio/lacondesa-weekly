// Run from the project root with node --import tsx scripts/optimize-guide-images.mjs
// after adding photos. Keep the originals for social cards and WebP fallback.
import fs from "node:fs/promises";
import { createRequire } from "node:module";
import sharp from "sharp";

const loadTs = createRequire(import.meta.url);
const { photos } = loadTs("../src/lib/guide/photos.ts");
const { collection } = loadTs("../src/lib/guide/collection.ts");

const root = "public/images";
const output = root + "/display";
const variants = { photos: [], illustrations: [], wide: ["turquesa", "cruce", "maximo"] };
const illustrations = [
  "angel",
  "breakfast",
  "brunch",
  "cafeteria",
  "condesa",
  "doors",
  "flowers",
  "juarez",
  "letter",
  "market",
  "negocios",
  "news",
  "notes",
  "park",
  "roma",
  "salad",
  "smoothies",
  "tacos",
];

async function encodePhoto({ file, focus, width, height }) {
  const input = root + "/fotos/" + file;
  // Landscape frames on phones and cards are at least 1.3:1. Discard only
  // pixels hidden by object-fit, keeping the existing vertical focal point.
  const visibleHeight = Math.min(height, Math.ceil(width / 1.3));
  const photo = sharp(input + ".webp").extract({
    top: Math.round(((height - visibleHeight) * focus) / 100),
    left: 0,
    width,
    height: visibleHeight,
  });
  if (variants.wide.includes(file)) {
    await photo
      .clone()
      .avif({ quality: 54, effort: 5 })
      .toFile(output + "/" + file + "-wide.avif");
  }
  const small = await photo
    .clone()
    .resize({
      width: Math.min(720, Math.round(width / 2)),
      withoutEnlargement: true,
    })
    .avif({ quality: 48, effort: 5 })
    .toBuffer();
  const existing = await fs.stat(input + "-sm.webp");
  if (small.length < existing.size * 0.93) {
    await fs.writeFile(output + "/" + file + ".avif", small);
    variants.photos.push(file);
  }
}

async function main() {
  await fs.mkdir(output, { recursive: true });
  const queue = [...Object.values(photos), ...Object.values(collection)];
  for (let i = 0; i < queue.length; i += 3)
    await Promise.all(queue.slice(i, i + 3).map(encodePhoto));
  for (const name of illustrations) {
    await sharp(root + "/postales/" + name + ".webp")
      .avif({ quality: 51, effort: 5 })
      .toFile(output + "/art-" + name + ".avif");
    await sharp(root + "/postales/" + name + ".webp")
      .resize({ width: 560, withoutEnlargement: true })
      .avif({ quality: 46, effort: 5 })
      .toFile(output + "/art-" + name + "-sm.avif");
    variants.illustrations.push(name);
  }
  variants.photos.sort();
  await fs.writeFile(
    "src/lib/guide/display-images.json",
    JSON.stringify(variants, null, 2) + "\n",
  );
  console.log(
    variants.photos.length,
    "photos and",
    variants.illustrations.length,
    "illustrations",
  );
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
