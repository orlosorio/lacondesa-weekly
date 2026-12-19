import type { Metadata } from "next";
import { areas, categories, type Place, type Lang, type Area } from "./places";
import { type Guide, guidePath, listsPath, directoryPath } from "./guides";
import { areaPath, artPath, origin, translations } from "./paths";

export const areaArt = {
  condesa: "deco",
  hipodromo: "park",
  "roma-norte": "roma",
  "roma-sur": "market",
  reforma: "angel",
  juarez: "juarez",
};
export function placeArt(p: Place) {
  const art = {
    cafes: "coffee",
    food: "patio",
    bakery: "bread",
    bars: "bar",
    parks: "plaza",
    art: "museum",
    landmarks: "deco",
    books: "books",
    tacos: "tacos",
    services: "barber",
    shops: "market",
  };
  return ["art", "landmarks", "parks"].includes(p.category)
    ? areaArt[p.area]
    : art[p.category];
}
function meta(
  lang: Lang,
  path: string,
  title: string,
  description: string,
  art = "condesa",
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
export function listMeta(l: Lang) {
  return l === "es"
    ? meta(
        l,
        listsPath(l),
        "Guías de la Condesa, Roma y Reforma",
        "Dónde comer y qué visitar en CDMX. Elige una ruta a pie, una taquería o un museo en la Condesa, Roma, Juárez y Chapultepec.",
        "roma",
      )
    : meta(
        l,
        listsPath(l),
        "Mexico City guides to Condesa, Roma & Reforma",
        "Where to eat, drink and walk in Mexico City. Browse guides to tacos, cafés, parks and museums in Condesa, Roma, Juárez and Chapultepec.",
        "roma",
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
        "park",
      )
    : meta(
        l,
        directoryPath(l),
        "Mexico City local directory",
        "Find cafés, museums, bookstores, parks, restaurants and bars by street, neighborhood or name, with directions and sources for every listing.",
        "park",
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
    placeArt(p),
  );
}
