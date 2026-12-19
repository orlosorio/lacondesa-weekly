import { Fan, Landmark } from "./landmarks";
import { pairings } from "@/lib/guide/pairings";
import type { PlaceId } from "@/lib/guide/places";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Footprints } from "lucide-react";
import {
  areas,
  categories,
  places,
  type Place,
  type Lang,
} from "@/lib/guide/places";
import {
  directoryPath,
  guides,
  listsPath,
  placePath,
  guidePath,
  themes,
  type Guide,
} from "@/lib/guide/guides";
import { origin, areaPath, artPath, mapUrl, mapQuery } from "@/lib/guide/paths";
import { Cards, Crumbs, Heading, IndexData, JsonLd } from "./shared";
import { Save } from "./catalog";

function NextReads({ items, lang }: { items: Guide[]; lang: Lang }) {
  return (
    <section className="band">
      <Heading
        href={listsPath(lang)}
        label={lang === "es" ? "Más guías" : "All guides"}
      >
        {lang === "es" ? "Sigue explorando" : "Keep exploring"}
      </Heading>
      <Cards items={items} lang={lang} />
    </section>
  );
}
function Source({ p, lang }: { p: Place; lang: Lang }) {
  return (
    <a
      className="under"
      href={p.source}
      target="_blank"
      rel="noopener noreferrer"
    >
      {lang === "es" ? "Fuente" : "Source"} ·{" "}
      {new URL(p.source).hostname.replace(/^www\./, "")}{" "}
      <ArrowUpRight size={15} />
    </a>
  );
}
export function PlacePage({ p, lang }: { p: Place; lang: Lang }) {
  const es = lang === "es";
  const key = (Object.keys(places) as PlaceId[]).find((k) => places[k] === p)!;
  const pairing = pairings[key];
  const other = places[pairing.id];
  const score = (g: Guide) =>
    Number(g.ids.includes(key)) * 8 +
    Number(g.ids.includes(pairing.id)) * 3 +
    Number(g.ids.some((id) => places[id].area === p.area));
  const related = guides
    .filter((g) => score(g) > 0)
    .sort((a, b) => score(b) - score(a));
  return (
    <main lang={lang} className="guide shell interior">
      <Crumbs
        lang={lang}
        items={[
          [es ? "Directorio" : "Directory", directoryPath(lang)],
          [areas[p.area].name, areaPath(p.area, lang)],
          [p.name, placePath(p, lang)],
        ]}
      />
      <JsonLd
        value={{
          "@type": "Place",
          name: p.name,
          url: origin + placePath(p, lang),
          description: p.note[lang],
          hasMap: mapUrl(p),
          address: {
            "@type": "PostalAddress",
            streetAddress: p.address,
            addressLocality: "Ciudad de México",
            addressCountry: "MX",
          },
        }}
      />
      <div className="split">
        <div>
          <p className="kicker">
            <Fan />
            {categories[p.category][lang]} · {areas[p.area].name}
          </p>
          <h1>{p.name}</h1>
          <p className="address">
            <MapPin size={17} />
            {p.address}, CDMX
          </p>
          <p className="deck">{p.note[lang]}</p>
          <div className="actions">
            <a
              className="pill"
              href={mapUrl(p)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {es ? "Abrir en Google Maps" : "Open in Google Maps"}
              <ArrowUpRight size={17} />
            </a>
            <Save slug={p.slug} name={p.name} lang={lang} />
          </div>
          <Source p={p} lang={lang} />
        </div>
        <aside>
          <Landmark area={p.area} />
          <p className="kicker">{es ? "Combínalo con" : "Pair it with"}</p>
          <h2>
            <Link href={placePath(other, lang)}>
              {other.name} <ArrowUpRight size={21} />
            </Link>
          </h2>
          <p>{pairing.note[lang]}</p>
          <Link className="under" href={areaPath(p.area, lang)}>
            {es ? "Explora" : "Explore"} {areas[p.area].name} ↗
          </Link>
        </aside>
      </div>
      <NextReads items={related.slice(0, 4)} lang={lang} />
    </main>
  );
}
function directions(stops: Place[]) {
  const [from, ...waypoints] = stops.map(mapQuery);
  const to = waypoints.pop();
  return (
    "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=" +
    from +
    "&destination=" +
    to +
    "&waypoints=" +
    waypoints.join("%7C")
  );
}
export function GuidePage({ g, lang }: { g: Guide; lang: Lang }) {
  const es = lang === "es";
  const stops = g.ids.map((id) => places[id]);
  const others = guides.filter((other) => other !== g);
  const score = (other: Guide) =>
    Number(other.theme === g.theme) +
    other.ids.filter((id) => g.ids.includes(id)).length;
  const related = others.sort((a, b) => score(b) - score(a)).slice(0, 4);
  return (
    <main lang={lang} className="guide shell interior">
      <Crumbs
        lang={lang}
        items={[
          [es ? "Guías" : "Guides", listsPath(lang)],
          [g.title[lang], guidePath(g, lang)],
        ]}
      />
      <IndexData
        items={stops.map((p) => ({ name: p.name, href: placePath(p, lang) }))}
      />
      <article>
        <header className="split">
          <div>
            <p className="kicker">
              <Fan />
              {themes[g.theme][lang]} · {g.ids.length}{" "}
              {es ? "lugares" : "places"}
            </p>
            <h1>{g.title[lang]}</h1>
            <p className="deck">{g.intro[lang]}</p>
            {g.route && (
              <a
                className="pill route"
                href={directions(stops)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Footprints size={18} />
                {es
                  ? "Ruta a pie en Google Maps"
                  : "Walking route in Google Maps"}
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
          <Image
            priority
            unoptimized
            className={"detail-art cover-" + g.art}
            src={artPath(g.art)}
            alt=""
            width={500}
            height={333}
          />
        </header>
        <div className="read">
          <p className="tip">{g.tip[lang]}</p>
          <ol>
            {stops.map((p, i) => (
              <li key={p.slug}>
                <span className="number">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <Link className="kicker" href={areaPath(p.area, lang)}>
                    {areas[p.area].name}
                  </Link>
                  <h2>
                    <Link href={placePath(p, lang)}>
                      {p.name} <ArrowUpRight size={21} />
                    </Link>
                  </h2>
                  <a
                    className="address"
                    href={mapUrl(p)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin size={16} />
                    {p.address} ↗
                  </a>
                  <p>{p.note[lang]}</p>
                  <Source p={p} lang={lang} />
                </div>
                <Save slug={p.slug} name={p.name} lang={lang} />
              </li>
            ))}
          </ol>
        </div>
      </article>
      <NextReads items={related} lang={lang} />
    </main>
  );
}
