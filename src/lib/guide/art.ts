import type { Area, Category, Place } from "./places";

export const artPath = (art: string) => "/images/postales/" + art + ".webp";

export const areaArt: Record<Area, string> = {
  condesa: "condesa",
  hipodromo: "park",
  "roma-norte": "roma",
  "roma-sur": "market",
  reforma: "angel",
  juarez: "juarez",
};

// Named landmarks use an illustration of the site. Other listings get a
// neighborhood view or an editorial vignette, never a claimed venue photo.
const landmarks = new Map([
  ["parque-mexico", "park"],
  ["avenida-amsterdam", "walk"],
  ["plaza-popocatepetl", "popo"],
  ["edificio-basurto", "deco"],
  ["plaza-luis-cabrera", "plaza"],
  ["plaza-rio-de-janeiro", "roma"],
  ["angel-de-la-independencia", "angel"],
  ["museo-nacional-de-antropologia", "museum"],
  ["mercado-medellin", "market"],
]);

const vignettes = new Map([
  ["curiosa-juice-bar-cafe", "smoothies"],
  ["chiquitito-cafe", "cafeteria"],
  ["almanegra-roma", "pour"],
  ["maque-condesa", "breakfast"],
  ["esquina-comun", "wine"],
]);

const categoryArt: Partial<Record<Category, string>> = {
  cafes: "coffee",
  food: "patio",
  bakery: "bread",
  bars: "bar",
  books: "books",
  tacos: "tacos",
  services: "barber",
};

export function placeArt(p: Place) {
  const landmark = landmarks.get(p.slug);
  const vignette = vignettes.get(p.slug) ?? categoryArt[p.category];
  return {
    art: landmark ?? vignette ?? areaArt[p.area],
    subject: landmark ? "landmark" : vignette ? "vignette" : "neighborhood",
  };
}
