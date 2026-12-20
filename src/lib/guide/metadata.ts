import type { Metadata } from "next";
import { areas, categories, type Place, type Lang, type Area } from "./places";
import { type Guide, guidePath, listsPath, directoryPath } from "./guides";
import { businessPath, areaPath, origin, translations } from "./paths";
import { filename, socialCards } from "./cards";
import { aboutPath, teamPath, authorPath, type editors } from "./editors";

export function meta(
  lang: Lang,
  path: string,
  title: string,
  description: string,
  type: "article" | "website" | "profile" = "website",
  portrait?: string,
  dates?: { datePublished?: string; dateModified?: string },
): Metadata {
  const pair = translations[path];
  const en = lang === "en" ? path : pair;
  const es = lang === "es" ? path : pair;
  const file = filename(path);
  const card = socialCards.get(file);
  const image = portrait || origin + "/social/" + (card ? file : "cover.jpg");
  const alt = portrait ? title : (card?.title || title) + " · La Condesa";
  const images = [
    { url: image, width: 1200, height: 630, alt, type: "image/jpeg" },
  ];
  const clean = description.replace(/\s+/g, " ").trim();
  const short =
    clean.length > 158
      ? clean.slice(0, 155).replace(/\s+\S*$/, "") + "…"
      : clean;
  return {
    title: {
      absolute: title.endsWith("La Condesa") ? title : title + " | La Condesa",
    },
    description: short,
    alternates: {
      canonical: origin + path,
      ...(pair
        ? {
            languages: {
              en: origin + en,
              "es-MX": origin + es,
              "x-default": origin + en,
            },
          }
        : {}),
    },
    openGraph: {
      type,
      ...(dates && {
        publishedTime: dates.datePublished,
        modifiedTime: dates.dateModified,
      }),
      siteName: "La Condesa",
      url: origin + path,
      title,
      description: short,
      images,
      locale: lang === "es" ? "es_MX" : "en_US",
      ...(pair ? { alternateLocale: [lang === "es" ? "en_US" : "es_MX"] } : {}),
    },
    twitter: { card: "summary_large_image", title, description: short, images },
  };
}
export const aboutMeta = (lang: Lang) =>
  meta(
    lang,
    aboutPath(lang),
    lang === "es" ? "Sobre La Condesa" : "About La Condesa",
    lang === "es"
      ? "Quiénes hacemos la guía de la Condesa y la Roma, cómo elegimos las recomendaciones, qué relaciones declaramos y cómo pedir una corrección."
      : "Meet the editors behind our Mexico City neighborhood guide. Learn how we choose places, disclose business ties and handle corrections.",
  );
export const teamMeta = (lang: Lang) =>
  meta(
    lang,
    teamPath(lang),
    lang === "es"
      ? "El equipo detrás de La Condesa"
      : "The people behind La Condesa",
    lang === "es"
      ? "Conoce a Orlando Osorio, Mónica Belot y los colaboradores de nuestras guías de la Condesa y la Roma. Perfiles, experiencia y artículos."
      : "Meet Orlando Osorio, Mónica Belot and the contributors to our Mexico City guides. Read their profiles, areas of expertise and published work.",
  );
export const editorMeta = (e: (typeof editors)[number], lang: Lang) =>
  meta(
    lang,
    authorPath(e.slug, lang),
    e.name + " · " + e.role[lang],
    e.intro[lang],
    "profile",
  );
export function homeMeta(l: Lang) {
  return l === "es"
    ? meta(
        l,
        "/es",
        "Qué hacer en la Condesa, Roma y Reforma, CDMX",
        "Guías de barrio, cafeterías, restaurantes, museos y rutas a pie en la Condesa, la Roma y Reforma. Guarda tus lugares favoritos y ábrelos en el mapa.",
      )
    : meta(
        l,
        "/",
        "Condesa, Roma & Reforma neighborhood guide, Mexico City",
        "Explore Mexico City’s cafés, restaurants, museums and parks. Find local guides and walking routes in Condesa, Roma Norte, Juárez and along Reforma.",
      );
}
export function businessMeta(l: Lang) {
  return meta(
    l,
    businessPath(l),
    l === "es"
      ? "Para negocios de la Condesa y la Roma"
      : "For local businesses in Condesa and Roma",
    l === "es"
      ? "Solicita una ficha en el directorio, encarga contenido para tu negocio o comparte una apertura, evento o noticia de la Condesa y Roma Norte con la redacción."
      : "Request a directory listing, commission content for your business or share an opening, event or news from Condesa and Roma Norte with our editors.",
  );
}
export function listMeta(l: Lang) {
  return l === "es"
    ? meta(
        l,
        listsPath(l),
        "Guías de la Condesa, Roma y Reforma",
        "Dónde comer, qué visitar y dónde hospedarte en la Condesa y Roma Norte. Guías de barrio con direcciones, mapas y rutas a pie en CDMX.",
      )
    : meta(
        l,
        listsPath(l),
        "Mexico City guides to Condesa, Roma & Reforma",
        "Where to eat, stay and explore in Condesa and Roma Norte. Discover Mexico City on foot with local guides to restaurants, boutique hotels, cafés and art.",
      );
}
export function directoryMeta(l: Lang, a?: Area) {
  if (a)
    return meta(
      l,
      areaPath(a, l),
      l === "es"
        ? "Qué hacer en " + areas[a].name + ", CDMX"
        : "Things to do in " + areas[a].name + ", Mexico City",
      areas[a].intro[l],
    );
  return l === "es"
    ? meta(
        l,
        directoryPath(l),
        "Directorio de lugares en la Condesa y la Roma",
        "Busca lugares en la Condesa, Roma, Juárez, Hipódromo y Reforma por categoría, calle o nombre. Consulta direcciones, fuentes y mapas.",
      )
    : meta(
        l,
        directoryPath(l),
        "Mexico City local directory",
        "Find cafés, museums, bookstores, parks, restaurants and bars by street, neighborhood or name, with directions and sources for every listing.",
      );
}
export function guideMeta(g: Guide, l: Lang) {
  return meta(
    l,
    guidePath(g, l),
    g.title[l],
    g.intro[l],
    "article",
    undefined,
    g,
  );
}
export function placeMeta(p: Place, l: Lang) {
  return meta(
    l,
    directoryPath(l) + "/" + p.area + "/" + p.slug,
    p.name +
      (l === "es" ? " en " : " in ") +
      areas[p.area].name +
      (l === "es" ? ", CDMX" : ", Mexico City"),
    categories[p.category][l] + " · " + p.address + ". " + p.note[l],
  );
}
