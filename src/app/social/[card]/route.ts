import { createElement } from "react";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { socialCards } from "@/lib/guide/cards";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return [...socialCards.keys()].map((card) => ({ card }));
}

const assets = join(process.cwd(), "public");
const caslon = readFile(join(process.cwd(), "src/assets/LibreCaslonText.ttf"));
const ink = "#113e33",
  clay = "#a63c22";
const svg = (source: string) => Buffer.from(source);

// Render in Caslon and fit the actual glyphs, including accents and descenders.
async function type(
  text: string,
  size: number,
  width: number,
  maxHeight: number,
  color: string,
) {
  for (let pt = size; pt >= 16; pt -= 3) {
    const response = new ImageResponse(
      createElement(
        "div",
        {
          style: {
            fontFamily: "Caslon",
            fontSize: pt,
            color,
            letterSpacing: pt > 28 ? "-0.035em" : "0",
            lineHeight: 1.15,
            width,
          },
        },
        text,
      ),
      {
        width: width + 6,
        height: maxHeight + 110,
        fonts: [{ name: "Caslon", data: await caslon, weight: 400 }],
      },
    );
    const result = await sharp(Buffer.from(await response.arrayBuffer()))
      .trim({ threshold: 2 })
      .png()
      .toBuffer({ resolveWithObject: true });
    if (result.info.height <= maxHeight) return result;
  }
  throw Error("Social title exceeds the frame");
}
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ card: string }> },
) {
  const { card } = await params;
  const item = socialCards.get(card);
  if (!item) return new Response(null, { status: 404 });
  const image = item.photo
    ? sharp(join(assets, "images/fotos", item.photo.file + ".webp"))
    : sharp(join(assets, "images/postales", item.art + ".webp"));
  const [brand, scene, title, section, domain] = await Promise.all([
    readFile(join(assets, "brand.svg"), "utf8"),
    image
      .resize(580, 630, {
        position: item.photo && item.photo.focus > 80 ? "south" : "centre",
      })
      .png()
      .toBuffer(),
    type(
      item.title,
      item.title.length > 48 ? 47 : item.title.length > 30 ? 53 : 61,
      512,
      282,
      ink,
    ),
    type(item.label, 23, 512, 35, clay),
    type("lacondesa.mx", 24, 220, 32, ink),
  ]);
  const logo = svg(
    brand
      .replace("viewBox=", 'width="330" height="48" viewBox=')
      .replace('href="#a"', 'xlink:href="#a"')
      .replace("<svg ", '<svg xmlns:xlink="http://www.w3.org/1999/xlink" '),
  );
  const trim =
    svg(`<svg xmlns="http://www.w3.org/2000/svg" width="620" height="630">
    <path d="M54 135H566 M54 510H566" stroke="#bbc4b3" stroke-width="2"/>
    <path fill="${clay}" transform="translate(511 529)" d="m32 9 6 5-6 31-6-31zm-9 7 6 29-15-22zm18 0 9 7-15 22zM11 26l15 19-20-11zm42 0 5 8-20 11zM9 39l14 8H11zm46 0-2 8H41zM19 50h26v3H19z"/>
  </svg>`);
  const jpg = await sharp({
    create: { width: 1200, height: 630, channels: 3, background: "#fbf8ee" },
  })
    .composite([
      { input: scene, top: 0, left: 620 },
      { input: trim, top: 0, left: 0 },
      { input: logo, top: 51, left: 54 },
      { input: section.data, top: 170, left: 54 },
      {
        input: title.data,
        top: Math.floor(351 - title.info.height / 2),
        left: 54,
      },
      { input: domain.data, top: 549, left: 54 },
    ])
    .jpeg({ quality: 88, chromaSubsampling: "4:4:4" })
    .toBuffer();
  return new Response(new Uint8Array(jpg), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
