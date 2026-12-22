import { pageSchema } from "@/lib/guide/schema";
import { guidePhotos } from "@/lib/guide/photos";
import { PhotoImage } from "./photo";
import { Fan } from "./landmarks";
import { areaArt } from "@/lib/guide/art";
import { Illustration } from "./illustration";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { type Lang, areas, areaKeys, allPlaces } from "@/lib/guide/places";
import {
  basePath,
  directoryPath,
  type Guide,
  guidePath,
  themes,
} from "@/lib/guide/guides";
import { areaPath, origin } from "@/lib/guide/paths";

export function JsonLd({ value }: { value: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...value,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function Crumbs({
  lang,
  items,
}: {
  lang: Lang;
  items: [string, string][];
}) {
  const list = [["La Condesa", basePath(lang) || "/"], ...items];
  return (
    <nav aria-label={lang === "es" ? "Ruta" : "Breadcrumbs"} className="crumbs">
      <JsonLd
        value={{
          "@type": "BreadcrumbList",
          itemListElement: list.map(([name, href], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: origin + href,
          })),
        }}
      />
      {list.map(([name, href], i) =>
        i === list.length - 1 ? (
          <span key={href} aria-current="page">
            {name}
          </span>
        ) : (
          <Link prefetch={false} key={href} href={href}>
            {name}
            <ChevronRight size={13} />
          </Link>
        ),
      )}
    </nav>
  );
}
export function PageData({
  path,
  name,
  lang = "en",
  type,
}: {
  path: string;
  name: string;
  lang?: Lang;
  type?: string;
}) {
  return <JsonLd value={pageSchema(path, name, lang, type)} />;
}

export function IndexData({
  items,
  path,
  name,
  lang = "en",
  collection = false,
}: {
  path: string;
  name: string;
  lang?: Lang;
  collection?: boolean;
  items: { name: string; href?: string; entity?: Record<string, unknown> }[];
}) {
  return (
    <>
      {collection && (
        <JsonLd
          value={{
            ...pageSchema(path, name, lang, "CollectionPage"),
            mainEntity: { "@id": origin + path + "#list" },
          }}
        />
      )}
      <JsonLd
        value={{
          "@type": "ItemList",
          "@id": origin + path + "#list",
          name,
          numberOfItems: items.length,
          itemListElement: items.map(({ name, href, entity }, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            url: href ? new URL(href, origin).href : undefined,
            item: entity,
          })),
        }}
      />
    </>
  );
}
export function Cards({
  items,
  lang,
  summaries = false,
  leadArt,
}: {
  items: Guide[];
  lang: Lang;
  summaries?: boolean;
  leadArt?: string;
}) {
  return (
    <div className="guide-grid">
      {items.map((g) => {
        const photo = g.art === leadArt ? undefined : guidePhotos[g.art];
        return (
          <Link
            className="guide-card"
            href={guidePath(g, lang)}
            key={g.slug.en}
            prefetch={false}
          >
            <div className="cover">
              {photo ? (
                <PhotoImage photo={photo} lang={lang} className="card-art" />
              ) : (
                <Illustration
                  className="card-art"
                  art={g.art === leadArt ? "notes" : g.art}
                  priority={false}
                />
              )}
            </div>
            <p className="kicker">
              {themes[g.theme][lang]}
              <span /> {g.ids.length} {lang === "es" ? "lugares" : "places"}
            </p>
            <h3>{g.title[lang]}</h3>
            {summaries && <p className="summary">{g.intro[lang]}</p>}
          </Link>
        );
      })}
    </div>
  );
}
export function Heading({
  children,
  href,
  label,
}: {
  children: React.ReactNode;
  href?: string;
  label?: string;
}) {
  return (
    <div className="section-heading">
      <h2>
        <Fan />
        {children}
      </h2>
      {href && (
        <Link className="under" href={href}>
          {label} <ArrowRight size={17} />
        </Link>
      )}
    </div>
  );
}
export function Areas({ lang }: { lang: Lang }) {
  const es = lang === "es";
  return (
    <section className="band" id="barrios">
      <Heading
        href={directoryPath(lang)}
        label={es ? "Ver directorio" : "All places"}
      >
        {es ? "De colonia en colonia" : "Neighborhoods"}
      </Heading>
      <div className="area-grid">
        {areaKeys.map((key) => (
          <Link prefetch={false} key={key} href={areaPath(key, lang)}>
            <Illustration
              className="area-art"
              art={key === "roma-sur" ? "tacos" : areaArt[key]}
              priority={false}
            />
            <span>{areas[key].name}</span>
            <small>
              {allPlaces.filter((p) => p.area === key).length}{" "}
              {es ? "lugares" : "places"}
            </small>
          </Link>
        ))}
      </div>
    </section>
  );
}
