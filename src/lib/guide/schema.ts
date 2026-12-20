import { placePath } from "./guides";
import { origin } from "./paths";
import { publisher } from "./publisher";
import { places, type PlaceId, type Category, type Lang } from "./places";

const categoryType: Record<Category, string> = {
  cafes: "CafeOrCoffeeShop",
  bakery: "Bakery",
  bars: "BarOrPub",
  food: "Restaurant",
  tacos: "Restaurant",
  hotels: "Hotel",
  books: "BookStore",
  art: "Place",
  dessert: "IceCreamShop",
  parks: "Place",
  services: "HairSalon",
  landmarks: "LandmarksOrHistoricalBuildings",
  shops: "Store",
};

// A directory section may mix different kinds of places, e.g. plazas and parks.
const specificType: Partial<Record<PlaceId, string>> = {
  mexico: "Park",
  espana: "Park",
  estanque: "Pond",
  foro: "PerformingArtsTheater",
  shakespeare: "PerformingArtsTheater",
  bajo: "MusicVenue",
  tonala: "MovieTheater",
  omr: "ArtGallery",
  arroniz: "ArtGallery",
  maia: "ArtGallery",
  norden: "ArtGallery",
  capilla: "Museum",
  modo: "Museum",
  mucho: "Museum",
  cera: "Museum",
  castle: "Museum",
  mam: "Museum",
  tamayo: "Museum",
  mna: "Museum",
  medellin: "Place",
  bazar: "Place",
  delirio: "GroceryStore",
  carla: "ClothingStore",
  grados: "ClothingStore",
};

export function placeEntity(key: PlaceId, lang: Lang) {
  const p = places[key];
  return {
    "@type": specificType[key] ?? categoryType[p.category],
    "@id": origin + placePath(p, "en") + "#place",
    address: {
      "@type": "PostalAddress",
      streetAddress: p.address,
      addressLocality: "Ciudad de México",
      addressRegion: "Ciudad de México",
      addressCountry: "MX",
    },
    name: p.name,
    url: origin + placePath(p, lang),
  };
}

export function pageSchema(
  path: string,
  name: string,
  lang: Lang,
  type = "WebPage",
) {
  return {
    "@type": type,
    "@id": origin + path + "#page",
    name,
    url: origin + path,
    inLanguage: lang === "es" ? "es-MX" : "en",
    isPartOf: { "@id": origin + "/#website" },
    publisher,
  };
}
