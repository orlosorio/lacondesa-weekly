import type { Metadata } from "next";
import { areas, categories, type Place, type Lang, type Area } from "./places";
import { type Guide, guidePath, listsPath, directoryPath } from "./guides";
import { businessPath, areaPath, origin, translations } from "./paths";
import { areaArt, artPath, placeArt } from "./art";

function meta(
  lang: Lang,
  path: string,
  title: string,
  description: string,
  art = "share",
): Metadata {
  const en = lang === "en" ? path : translations[path];
  const es = lang === "es" ? path : translations[path];
  const images = [origin + artPath(art)];
  const short =
    description.length > 158
      ? description.slice(0, 155).replace(/\s+\S*$/, "") + "…"
      : description;
  return {
    title: { absolute: title + " | La Condesa" },
    description: short,
    alternates: {
      canonical: origin + path,
      languages: {
        en: origin + en,
        "es-MX": origin + es,
        "x-default": origin + en,
      },
    },
    openGraph: {
      type: "website",
      locale: lang === "es" ? "es_MX" : "en_US",
      siteName: "La Condesa",
      url: origin + path,
      title,
      description: short,
      images,
    },
    twitter: { card: "summary_large_image", title, description: short, images },
  };
}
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
    "negocios",
  );
}
export function listMeta(l: Lang) {
  return l === "es"
    ? meta(
        l,
        listsPath(l),
        "Guías de la Condesa, Roma y Reforma",
        "Dónde comer, qué visitar y dónde hospedarte en la Condesa y Roma Norte. Guías de barrio con direcciones, mapas y rutas a pie en CDMX.",
        "notes",
      )
    : meta(
        l,
        listsPath(l),
        "Mexico City guides to Condesa, Roma & Reforma",
        "Where to eat, stay and explore in Condesa and Roma Norte. Discover Mexico City on foot with local guides to restaurants, boutique hotels, cafés and art.",
        "notes",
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
      areaArt[a],
    );
  return l === "es"
    ? meta(
        l,
        directoryPath(l),
        "Directorio de lugares en la Condesa y la Roma",
        "Busca lugares en la Condesa, Roma, Juárez, Hipódromo y Reforma por categoría, calle o nombre. Consulta direcciones, fuentes y mapas.",
        "popo",
      )
    : meta(
        l,
        directoryPath(l),
        "Mexico City local directory",
        "Find cafés, museums, bookstores, parks, restaurants and bars by street, neighborhood or name, with directions and sources for every listing.",
        "popo",
      );
}
export function guideMeta(g: Guide, l: Lang) {
  return meta(l, guidePath(g, l), g.title[l], g.intro[l], g.art);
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
    placeArt(p).art,
  );
}
