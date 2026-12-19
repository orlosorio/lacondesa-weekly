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
  ["reloj-del-parque-mexico", "park"],
  ["estanque-del-parque-mexico", "lago"],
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
  ["restaurante-rosetta", "comedor"],
  ["maximo-bistrot", "comedor"],
  ["meroma", "comedor"],
  ["expendio-de-maiz", "comedor"],
  ["quentin-cafe-roma", "espresso"],
  ["buna-orizaba", "espresso"],
  ["cardinal-casa-de-cafe", "pour"],
  ["lalo-roma-norte", "huevos"],
  ["madre-cafe", "brunch"],
  ["licoreria-limantour-roma", "bar"],
  ["rayo-cocktail-bar", "bar"],
  ["cafe-de-nadie", "vinilos"],
  ["casa-bosques", "books"],
  ["180-grados", "colima"],
  ["carla-fernandez-roma", "telas"],
  ["abarrotes-delirio", "colima"],
  ["galeria-omr", "galeria"],
  ["arroniz-arte-contemporaneo", "galeria"],
  ["maia-contemporary", "galeria"],
  ["galerie-nordenhake-mexico", "galeria"],
  ["nima-local-house-hotel", "hospedaje"],
  ["la-valise-mexico-city", "hospedaje"],
  ["brick-hotel", "hospedaje"],
  ["casa-goliana", "hospedaje"],
  ["condesa-df", "estancia"],
  ["hotel-san-fernando", "estancia"],
  ["casa-decu", "estancia"],
  ["andaz-mexico-city-condesa", "estancia"],
  ["ardente-condesa", "pizza"],
  ["pizzeria-della-madonna-condesa", "pizza"],
  ["bikini-pizza", "pizza"],
  ["taqueria-orinoco-roma", "masa"],
  ["carinito-tacos", "tacos"],
  ["el-parnita", "tacos"],
  ["supra-roma-rooftop", "azotea"],
  ["balmori-roofbar", "azotea"],
  ["madre-roof", "azotea"],
  ["foro-shakespeare", "teatro"],
  ["bajo-circuito", "vinilos"],
  ["nipa-estudio-condesa", "telas"],
  ["lardo", "huevos"],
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
