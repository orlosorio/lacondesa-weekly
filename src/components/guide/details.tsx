import { placeEntity, pageSchema } from "@/lib/guide/schema";
import { Photograph } from "./photo";
import {
  locationPhotos,
  neighborhoodPhotos,
  guidePhotos,
  photoSrc,
} from "@/lib/guide/photos";
import { publisher } from "@/lib/guide/publisher";
import { Byline, Disclosure } from "./transparency";
import { Fan, Landmark } from "./landmarks";
import { pairings } from "@/lib/guide/pairings";
import type { PlaceId } from "@/lib/guide/places";
import { Illustration } from "./illustration";
import { artPath, placeArt } from "@/lib/guide/art";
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
import {
  businessPath,
  origin,
  areaPath,
  mapUrl,
  mapQuery,
} from "@/lib/guide/paths";
import { Cards, Crumbs, Heading, IndexData, JsonLd } from "./shared";
import { Save } from "./catalog";

function NextReads({
  items,
  lang,
  leadArt,
}: {
  items: Guide[];
  lang: Lang;
  leadArt: string;
}) {
  return (
    <section className="band">
      <Heading
        href={listsPath(lang)}
        label={lang === "es" ? "Más guías" : "All guides"}
      >
        {lang === "es" ? "Sigue explorando" : "Keep exploring"}
      </Heading>
      <Cards items={items} lang={lang} leadArt={leadArt} />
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
  const photo = locationPhotos[key];
  const scene = photo ?? neighborhoodPhotos[key];
  const { art, subject } = placeArt(p);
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
          ...placeEntity(key, lang),
          mainEntityOfPage: origin + placePath(p, lang),
          containedInPlace: { "@type": "Place", name: areas[p.area].name },
          description: p.note[lang],
          hasMap: mapUrl(p),
          image: photo && origin + photoSrc(photo),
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
              data-analytics="map_opened"
              data-place-slug={p.slug}
              target="_blank"
              rel="noopener noreferrer"
            >
              {es ? "Abrir en Google Maps" : "Open in Google Maps"}
              <ArrowUpRight size={17} />
            </a>
            <Save slug={p.slug} name={p.name} lang={lang} />
          </div>
          <Source p={p} lang={lang} />
          {key === "curiosa" && <Disclosure lang={lang} />}
        </div>
        {scene ? (
          <Photograph
            priority
            photo={scene}
            neighborhood={!photo}
            lang={lang}
            className="lead-photo"
          />
        ) : (
          <figure className="place-art">
            <Illustration art={art} className="detail-art" />
            <figcaption>
              {subject === "vignette"
                ? es
                  ? "Escena de barrio"
                  : "Neighborhood vignette"
                : (es ? "Postal de " : "Postcard from ") +
                  (subject === "landmark" ? p.name : areas[p.area].name)}
              <span aria-hidden> · </span>
              {es ? "Ilustración de La Condesa" : "Illustration by La Condesa"}
            </figcaption>
          </figure>
        )}
      </div>
      <aside className="pairing">
        <Landmark area={p.area} />
        <div>
          <p className="kicker">{es ? "Combínalo con" : "Pair it with"}</p>
          <h2>
            <Link href={placePath(other, lang)}>
              {other.name} <ArrowUpRight size={21} />
            </Link>
          </h2>
          <p>{pairing.note[lang]}</p>
        </div>
        <Link prefetch={false} className="under" href={areaPath(p.area, lang)}>
          {es ? "Explora" : "Explore"} {areas[p.area].name} ↗
        </Link>
      </aside>
      {!["parks", "landmarks"].includes(p.category) && (
        <Link
          prefetch={false}
          className="under business-link"
          href={businessPath(lang)}
        >
          {lang === "es"
            ? "¿Es tu negocio? Solicita una actualización"
            : "Is this your business? Request an update"}{" "}
          ↗
        </Link>
      )}
      <NextReads items={related.slice(0, 4)} lang={lang} leadArt={art} />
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
  const lead = guidePhotos[g.art];
  // Prefer a documented stop. Use a captioned street scene if none is available.
  const stopIndex = g.ids.findIndex(
    (id, i) => i > 0 && locationPhotos[id] && locationPhotos[id] !== lead,
  );
  const insetIndex =
    stopIndex >= 0
      ? stopIndex
      : g.ids.findIndex(
          (id, i) =>
            i > 0 && neighborhoodPhotos[id] && neighborhoodPhotos[id] !== lead,
        );
  const inset = (stopIndex >= 0 ? locationPhotos : neighborhoodPhotos)[
    g.ids[insetIndex]
  ];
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
        path={guidePath(g, lang)}
        name={g.title[lang]}
        items={stops.map((p, i) => ({
          name: p.name,
          href: placePath(p, lang),
          entity: placeEntity(g.ids[i], lang),
        }))}
      />
      <JsonLd
        value={{
          ...pageSchema(guidePath(g, lang), g.title[lang], lang, "Article"),
          "@id": origin + guidePath(g, lang) + "#article",
          mainEntity: { "@id": origin + guidePath(g, lang) + "#list" },
          articleSection: themes[g.theme][lang],
          mainEntityOfPage: origin + guidePath(g, lang),
          headline: g.title[lang],
          datePublished: g.datePublished,
          dateModified: g.dateModified,
          description: g.intro[lang],
          image: origin + (lead ? photoSrc(lead) : artPath(g.art)),
          author: publisher,
          about: [...new Set(stops.map((p) => areas[p.area].name))].map(
            (name) => ({ "@type": "Place", name: name + ", CDMX" }),
          ),
        }}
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
            <Byline lang={lang} dateModified={g.dateModified} />
            {g.route && (
              <a
                className="pill route"
                href={directions(stops)}
                data-analytics="route_opened"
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
          {lead ? (
            <Photograph
              priority
              photo={lead}
              lang={lang}
              className="lead-photo"
            />
          ) : (
            <Illustration className="detail-art" art={g.art} />
          )}
        </header>
        <div className="read">
          <p className="tip">{g.tip[lang]}</p>
          {g.ids.includes("curiosa") && <Disclosure lang={lang} />}
          <ol>
            {stops.map((p, i) => (
              <li key={p.slug}>
                <span className="number">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <Link
                    prefetch={false}
                    className="kicker"
                    href={areaPath(p.area, lang)}
                  >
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
                    data-analytics="map_opened"
                    data-place-slug={p.slug}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin size={16} />
                    {p.address} ↗
                  </a>
                  <p>{g.notes?.[g.ids[i]]?.[lang] ?? p.note[lang]}</p>
                  <Source p={p} lang={lang} />
                </div>
                <Save slug={p.slug} name={p.name} lang={lang} />
                {i === insetIndex && inset && (
                  <Photograph
                    photo={inset}
                    neighborhood={stopIndex < 0}
                    lang={lang}
                    className="stop-photo"
                  />
                )}
              </li>
            ))}
          </ol>
          {g.question && g.answer && (
            <aside className="guide-answer">
              <h2>{g.question[lang]}</h2>
              <p>{g.answer[lang]}</p>
              {g.sources && (
                <div className="official-links">
                  {g.sources.map(([name, url]) => (
                    <a
                      key={url}
                      href={url}
                      className="under"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {name} <ArrowUpRight size={15} />
                    </a>
                  ))}
                </div>
              )}
            </aside>
          )}
        </div>
      </article>
      <NextReads items={related} lang={lang} leadArt={g.art} />
    </main>
  );
}
