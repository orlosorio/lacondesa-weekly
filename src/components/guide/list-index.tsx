import { Updated } from "@/components/guide/updated";
import { guidePhotos, photos, type Photo } from "@/lib/guide/photos";
import { PhotoImage } from "./photo";
import { IllustratedHeading } from "@/components/guide/illustration";
import { Illustration } from "./illustration";
import Link from "next/link";
import { guides, listsPath, guidePath, themes } from "@/lib/guide/guides";
import type { Lang } from "@/lib/guide/places";
import { Crumbs, IndexData } from "./shared";

const topics: Partial<Record<keyof typeof themes, Photo>> = {
  coffee: photos.cafe,
  culture: guidePhotos.teatro,
  night: guidePhotos.bar,
  walk: photos.moto,
  food: photos.rosetta,
  shopping: photos.chiles,
  stay: photos.ventana,
  local: photos.perros,
};
export default function ListIndex({ lang }: { lang: Lang }) {
  const es = lang === "es";
  return (
    <main className="guide shell interior" lang={lang}>
      <Crumbs
        lang={lang}
        items={[[es ? "Guías" : "Guides", listsPath(lang)]]}
      />
      <IllustratedHeading art="notes">
        <h1>{es ? "Guías de barrio" : "Neighborhood guides"}</h1>
        <p className="deck">
          {es
            ? `${guides.length} guías de cafés, restaurantes, hoteles y paseos por la Condesa, la Roma y sus alrededores.`
            : `${guides.length} guides to cafés, restaurants, hotels and walks in Condesa, Roma and nearby neighborhoods.`}
        </p>
      </IllustratedHeading>
      <IndexData
        path={listsPath(lang)}
        lang={lang}
        collection
        name={es ? "Guías de barrio" : "Neighborhood guides"}
        items={Object.keys(themes).flatMap((theme) =>
          guides
            .filter((g) => g.theme === theme)
            .map((g) => ({ name: g.title[lang], href: guidePath(g, lang) })),
        )}
      />
      <nav className="topics" aria-label={es ? "Temas" : "Topics"}>
        {Object.entries(themes).map(([id, title]) => (
          <a className="filter-chip" key={id} href={"#" + id}>
            {title[lang]}
          </a>
        ))}
      </nav>
      {Object.entries(themes).map(([id, title]) => {
        const photo = topics[id as keyof typeof themes];
        const list = guides.filter((g) => g.theme === id);
        return (
          <section className="topic-row" key={id} id={id}>
            <div>
              <h2>{title[lang]}</h2>
              {photo ? (
                <PhotoImage
                  photo={photo}
                  lang={lang}
                  className="topic-illustration"
                />
              ) : (
                <Illustration
                  art={list[0].art}
                  className="topic-illustration"
                  priority={false}
                />
              )}
            </div>
            <div>
              {list.map((g) => (
                <Link
                  className="guide-card"
                  href={guidePath(g, lang)}
                  key={g.slug.en}
                  prefetch={false}
                >
                  <div>
                    <h3>{g.title[lang]}</h3>
                    <Updated date={g.dateModified} lang={lang} compact />
                  </div>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
