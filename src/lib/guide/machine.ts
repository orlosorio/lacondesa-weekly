import {
  guides,
  guidePath,
  placePath,
  listsPath,
  directoryPath,
} from "./guides";
import {
  allPlaces,
  places,
  areas,
  areaKeys,
  categories,
  type Lang,
} from "./places";
import { authorPath, editors } from "./editors";
import { areaPath, businessPath, origin } from "./paths";
import { getArticles, getTeamMembers } from "@/sanity/fetch";

function link(title: string, path: string) {
  return "[" + title.replace(/[\[\]]/g, "") + "](" + origin + path + ")";
}
export async function machineText(full: boolean) {
  const [articles, members] = await Promise.all([
    getArticles(),
    getTeamMembers(),
  ]);
  const out = [
    "# La Condesa",
    "",
    "> Bilingual local guide to Condesa, Hipódromo, Roma and Reforma in Mexico City. Guías de barrio, rutas a pie y directorio local en español e inglés.",
    "",
    "Use the page in the reader’s language. The guide and directory URLs below are canonical. Each place links to its reference. Check current hours, reservations and menus with venues. Illustrations are editorial interpretations.",
    "",
    "## Publication and editorial team",
    "",
    "- " + link("Inicio", "/es") + " · " + link("Home", "/"),
    "- " +
      link("Criterio editorial y correcciones", "/es/nosotros") +
      " · " +
      link("Editorial approach and corrections", "/about"),
    "- " + link("Equipo", "/es/equipo") + " · " + link("Team", "/team"),
    ...editors.map(
      (e) =>
        "- " +
        link(e.name, authorPath(e.slug, "es")) +
        " · " +
        link(e.role.en, authorPath(e.slug, "en")),
    ),
    ...members
      .filter(
        (m) =>
          m.slug &&
          !m._id.startsWith("placeholder") &&
          !editors.some((e) => e.slug === m.slug),
      )
      .map((m) => "- " + link(m.name, "/team/" + m.slug)),
    "- " +
      link("Para negocios", businessPath("es")) +
      " · " +
      link("Listings, sponsored content and news tips", businessPath("en")),
    "- " + link("Contact and corrections", "/contact"),
    "",
    "Mónica Belot founded Curiosa Café. Orlando Osorio supports its operations and website. Paid collaborations are labeled. AI tools assist with research, drafting, translation and illustration.",
    "",
    "## Journal and newsletter",
    "",
    "- " + link("The journal", "/blog"),
    ...(articles.sanityArticles ?? [])
      .filter((a) => a.slug && a.hasBody)
      .map((a) => "- " + link(a.title, "/blog/" + a.slug)),
    "- " + link("La Condesa Weekly", "/subscribe"),
    "- " + link("Archive", "/archive"),
  ];
  for (const lang of ["es", "en"] as Lang[]) {
    const es = lang === "es";
    out.push(
      "",
      es ? "## Guías en español" : "## Guides in English",
      "",
      "- " + link(es ? "Todas las guías" : "All guides", listsPath(lang)),
    );
    for (const g of guides) {
      const ref = link(g.title[lang], guidePath(g, lang));
      if (!full) {
        out.push("- " + ref);
        continue;
      }
      out.push("", "### " + ref, "", g.intro[lang], "", g.tip[lang], "");
      for (const id of g.ids) {
        const p = places[id];
        out.push(
          "- " +
            link(p.name, placePath(p, lang)) +
            " · " +
            p.address +
            " · " +
            areas[p.area].name +
            " — " +
            (g.notes?.[id]?.[lang] ?? p.note[lang]),
        );
      }
      if (g.question && g.answer)
        out.push("", g.question[lang] + " " + g.answer[lang]);
      for (const [label, url] of g.sources ?? [])
        out.push("- [" + label + "](" + url + ")");
    }
    out.push(
      "",
      es ? "## Directorio" : "## Directory",
      "",
      "- " + link(es ? "Todos los lugares" : "All places", directoryPath(lang)),
    );
    for (const key of areaKeys) {
      const label = link(areas[key].name, areaPath(key, lang));
      if (!full) {
        out.push("- " + label);
        continue;
      }
      out.push("", "### " + label, "", areas[key].intro[lang], "");
      for (const p of allPlaces.filter((p) => p.area === key)) {
        out.push(
          "- " +
            link(p.name, placePath(p, lang)) +
            " · " +
            categories[p.category][lang] +
            " · " +
            p.address +
            " — " +
            p.note[lang] +
            " [" +
            (es ? "Fuente" : "Source") +
            "](" +
            p.source +
            ")",
        );
      }
    }
  }
  out.push(
    "",
    "## Optional",
    "",
    "- " + link("XML sitemap", "/sitemap.xml"),
    "- " +
      (full
        ? link("Short index", "/llms.txt")
        : link(
            "Full guides and place records in Spanish and English",
            "/llms-full.txt",
          )),
    "",
  );
  return new Response(out.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=600",
    },
  });
}
