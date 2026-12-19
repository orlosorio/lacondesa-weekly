import { editors, teamPath, authorPath, aboutPath } from "./editors";
import {
  allPlaces,
  areaKeys,
  type Lang,
  type Area,
  type Place,
} from "./places";
import {
  guides,
  guidePath,
  directoryPath,
  listsPath,
  placePath,
} from "./guides";

export const areaPath = (a: Area, l: Lang) => directoryPath(l) + "/" + a;
export const origin = "https://lacondesa.mx";
export const businessPath = (l: Lang) =>
  l === "es" ? "/es/negocios" : "/business";
export const paths = [
  { en: businessPath("en"), es: businessPath("es") },
  { en: "/", es: "/es" },
  { en: aboutPath("en"), es: aboutPath("es") },
  { en: teamPath("en"), es: teamPath("es") },
  ...editors.map((editor) => ({
    en: authorPath(editor.slug, "en"),
    es: authorPath(editor.slug, "es"),
  })),
  { en: directoryPath("en"), es: directoryPath("es") },
  { en: listsPath("en"), es: listsPath("es") },
  ...areaKeys.map((a) => ({ en: areaPath(a, "en"), es: areaPath(a, "es") })),
  ...allPlaces.map((p) => ({ en: placePath(p, "en"), es: placePath(p, "es") })),
  ...guides.map((g) => ({ en: guidePath(g, "en"), es: guidePath(g, "es") })),
];
export const translations = Object.fromEntries(
  paths.flatMap(({ en, es }) => [
    [en, es],
    [es, en],
  ]),
);
export const mapQuery = (p: Place) =>
  encodeURIComponent(
    [p.name, p.address, "Ciudad de México, México"].join(", "),
  );
export const mapUrl = (p: Place) =>
  "https://www.google.com/maps/search/?api=1&query=" + mapQuery(p);
