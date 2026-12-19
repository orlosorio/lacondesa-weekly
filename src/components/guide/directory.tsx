import { areaArt } from "@/lib/guide/art";
import { IllustratedHeading } from "@/components/guide/illustration";
import {
  places,
  allPlaces,
  areas,
  areaKeys,
  categories,
  categoryKeys,
  type Area,
  type Lang,
  type Category,
} from "@/lib/guide/places";
import { directoryPath, guides, placePath } from "@/lib/guide/guides";
import { areaPath } from "@/lib/guide/paths";
import { getAllRestaurants } from "@/lib/restaurants-service";
import { Catalog, type Row } from "./catalog";
import { Crumbs, Cards, Areas, Heading, IndexData } from "./shared";

const aliases: Record<Category, string> = {
  cafes:
    "coffee cafe café cafes cafés cafetería cafeterías espresso desayuno breakfast brunch",
  food: "food lunch cena dinner restaurante restaurants restaurantes comer",
  bakery: "bakery bakeries pan bread panadería panaderías breakfast desayuno",
  tacos: "taquerías taqueria tacos food comer lunch",
  bars: "bar bars bares cocktail cocktails drinks cocteles mezcal",
  parks: "park parks garden plaza parque parques plazas walks paseos",
  art: "museos museo museums museum art arte cultura cinema cine galerías",
  landmarks: "architecture arquitectura monumentos monuments",
  books: "books bookstore bookstores librería librerías libros",
  shops: "market shopping mercado mercados compras",
  services: "barber barbershop barbería corte",
};
export default async function Directory({
  lang,
  area,
}: {
  lang: Lang;
  area?: Area;
}) {
  const es = lang === "es";
  const title = es ? "Directorio" : "Directory";
  const leadArt = area ? areaArt[area] : "popo";
  const subset = allPlaces.filter((p) => !area || p.area === area);
  const rows: Row[] = subset.map((p) => ({
    name: p.name,
    slug: p.slug,
    category: p.category,
    area: p.area,
    address: p.address,
    href: placePath(p, lang),
    terms: [
      p.name,
      p.address,
      areas[p.area].name,
      p.area === "hipodromo" ? "Condesa" : "",
      p.area.startsWith("roma") ? "Roma" : "",
      aliases[p.category],
      p.note[lang],
    ].join(" "),
  }));
  if (!es) {
    for (const r of await getAllRestaurants()) {
      if (
        (area && area !== r.neighborhood.slug) ||
        rows.some((row) => row.slug === r.slug)
      )
        continue;
      const category = /café|cafe|coffee/i.test(r.category.join(" "))
        ? "cafes"
        : "food";
      rows.push({
        name: r.name,
        slug: r.slug,
        category,
        area: r.neighborhood.slug,
        address: r.address.street,
        href: "/spots/" + r.neighborhood.slug + "/" + r.slug,
        terms: [
          r.name,
          r.address.street,
          r.neighborhood.name,
          ...r.category,
        ].join(" "),
      });
    }
  }
  const related = area
    ? guides
        .filter((g) => g.ids.some((id) => subset.includes(places[id])))
        .slice(0, 4)
    : [];
  return (
    <main lang={lang} className="guide shell interior">
      <Crumbs
        lang={lang}
        items={
          area
            ? [
                [title, directoryPath(lang)],
                [areas[area].name, areaPath(area, lang)],
              ]
            : [[title, directoryPath(lang)]]
        }
      />
      <IllustratedHeading art={leadArt}>
        <h1>
          {area
            ? areas[area].name
            : es
              ? "Directorio local"
              : "Local directory"}
        </h1>
        <p className="deck">
          {area
            ? areas[area].intro[lang]
            : es
              ? "Explora por colonia, busca una dirección o guarda lugares para tu próxima salida."
              : "Explore by neighborhood, look up an address or save places for your next outing."}
        </p>
      </IllustratedHeading>
      <IndexData items={rows} />
      <Catalog
        lang={lang}
        fixed={area}
        rows={rows}
        areas={areaKeys.map((a) => ({ value: a, label: areas[a].name }))}
        categories={categoryKeys.map((c) => ({
          value: c,
          label: categories[c][lang],
        }))}
      />
      {related.length > 0 && (
        <section className="band">
          <Heading>{es ? "Guías de la zona" : "Guides to the area"}</Heading>
          <Cards items={related} lang={lang} leadArt={leadArt} />
        </section>
      )}
      <Areas lang={lang} />
    </main>
  );
}
