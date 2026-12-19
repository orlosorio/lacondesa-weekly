import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";

// One fan motif for browser tabs, search results, home screens and app icons.
const svg = await readFile("public/icon.svg", "utf8");
const render = (size, source = svg) =>
  sharp(Buffer.from(source), { density: 1152 })
    .resize(size, size)
    .png()
    .toBuffer();
const solid = svg.replace('rx="10"', 'rx="0"');
for (const [name, size, art] of [
  ["favicon-16x16", 16],
  ["favicon-32x32", 32],
  ["favicon-96x96", 96],
  ["apple-touch-icon", 180, solid],
  ["icon-192", 192],
  ["icon-512", 512],
  [
    "icon-maskable",
    512,
    solid.replace("<path ", '<path transform="translate(4 4) scale(.875)" '),
  ],
])
  await writeFile("public/" + name + ".png", await render(size, art));
const sizes = [16, 32, 48, 64, 96, 128, 256];
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
const parts = [header];
for (const [i, size] of sizes.entries()) {
  const png = await render(size);
  const entry = 6 + 16 * i;
  header[entry] = header[entry + 1] = size % 256;
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(png.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  parts.push(png);
  offset += png.length;
}
await writeFile("public/favicon.ico", Buffer.concat(parts));
