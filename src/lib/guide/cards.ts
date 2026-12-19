import { editors, authorPath } from "./editors";
import { HISTORIAS } from "../historias-data";
import { areas, areaKeys, categories, allPlaces } from "./places";
import { guides, guidePath, placePath } from "./guides";
import { areaPath } from "./paths";
import { areaArt, placeArt } from "./art";

export type Card = { title: string; art: string; label: string };
export function filename(path: string) {
  return (
    (path === "/" ? "cover" : path.slice(1).replaceAll("/", "--")) + ".jpg"
  );
}

// Only render known editorial entries. No request text or arbitrary image URLs.
export const socialCards = new Map<string, Card>();
function add(
  path: string,
  title: string,
  art: string,
  label = "Ciudad de México",
) {
  socialCards.set(filename(path), { title, art, label });
}
add(
  "/",
  "A neighborhood guide to Mexico City",
  "share",
  "Condesa · Roma · Reforma",
);
add(
  "/es",
  "Una guía de barrio para explorar la CDMX",
  "share",
  "Condesa · Roma · Reforma",
);
add("/business", "For local businesses", "negocios");
add("/es/negocios", "Tu negocio en La Condesa", "negocios");
add("/lists", "Neighborhood guides", "notes");
add("/es/guias", "Guías de barrio", "notes");
add("/spots", "Local directory", "popo");
add("/es/lugares", "Directorio local", "popo");
add("/team", "The people behind La Condesa", "cafeteria");
add("/es/equipo", "El equipo detrás de La Condesa", "cafeteria");
add("/about", "About La Condesa", "park");
add("/es/nosotros", "Sobre La Condesa", "park");
add("/contact", "Write to the editors", "doors");
add("/advertise", "Advertise in La Condesa", "condesa");
add("/privacy", "Privacy policy", "deco");
add("/terms", "Terms of service", "books");
add("/stories", "People of La Condesa", "flowers");
add("/historias", "Historias de La Condesa", "flowers");
add("/wall-of-love", "Neighborhood favorites", "comedor");
add("/blog", "The journal", "news");
add("/subscribe", "A letter from the neighborhood", "letter");
add("/archive", "The newsletter archive", "letter");
add(
  "/blog/best-coffee-shops-condesa-roma-cdmx",
  "Coffee shops in Condesa and Roma",
  "cafeteria",
);
add(
  "/blog/best-healthy-breakfast-spots-condesa-2026",
  "Healthy breakfasts in Condesa",
  "brunch",
);
add(
  "/blog/best-healthy-places-to-eat-mexico-city-2026",
  "Healthy places to eat in Mexico City",
  "salad",
);
add(
  "/blog/best-smoothies-la-condesa-mexico-city-2026-guide",
  "Smoothies in La Condesa",
  "smoothies",
);
for (const h of HISTORIAS)
  add("/historias/" + h.slug, h.name, "flowers", "Historias de La Condesa");
for (const lang of ["en", "es"] as const) {
  for (const e of editors)
    add(
      authorPath(e.slug, lang),
      e.name,
      e.slug === "orlando-osorio" ? "coffee" : "smoothies",
      e.role[lang],
    );
  for (const guide of guides)
    add(
      guidePath(guide, lang),
      guide.title[lang],
      guide.art,
      lang === "es" ? "Guías de barrio" : "Neighborhood guides",
    );
  for (const area of areaKeys)
    add(areaPath(area, lang), areas[area].name, areaArt[area]);
  for (const place of allPlaces)
    add(
      placePath(place, lang),
      place.name,
      placeArt(place).art,
      categories[place.category][lang] + " · " + areas[place.area].name,
    );
}
