import { Landmark, Fan } from "./landmarks";
import Link from "next/link";
import { getListicles } from "@/sanity/fetch";
import { guides, listsPath, guidePath, themes } from "@/lib/guide/guides";
import type { Lang } from "@/lib/guide/places";
import { Crumbs, Cards, IndexData } from "./shared";

export default async function ListIndex({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const cms = es
    ? []
    : (await getListicles()).filter(
        (l) => !guides.some((g) => g.slug.en === l.slug),
      );
  return (
    <main className="guide shell interior" lang={lang}>
      <Crumbs
        lang={lang}
        items={[[es ? "Guías" : "Guides", listsPath(lang)]]}
      />
      <header className="district-heading">
        <div>
          <h1>{es ? "Guías de barrio" : "Neighborhood guides"}</h1>
          <p className="deck">
            {es
              ? "Elige un tema y encuentra un plan para hoy."
              : "Pick a theme for an afternoon in Mexico City."}
          </p>
        </div>
        <Landmark area="condesa" />
      </header>
      <IndexData
        items={guides.map((g) => ({
          name: g.title[lang],
          href: guidePath(g, lang),
        }))}
      />
      <nav className="topics" aria-label={es ? "Temas" : "Topics"}>
        {Object.entries(themes).map(([id, title]) => (
          <a className="filter-chip" key={id} href={"#" + id}>
            {title[lang]}
          </a>
        ))}
      </nav>
      {Object.entries(themes).map(([id, title]) => (
        <section className="band" key={id} id={id}>
          <h2>
            <Fan />
            {title[lang]}
          </h2>
          <Cards lang={lang} items={guides.filter((g) => g.theme === id)} />
        </section>
      ))}
      {cms.length > 0 && (
        <section className="band">
          <h2>From our contributors</h2>
          {cms.map((l) => (
            <p key={l._id}>
              <Link className="under" href={"/lists/" + l.slug}>
                {l.title} ↗
              </Link>
            </p>
          ))}
        </section>
      )}
    </main>
  );
}
