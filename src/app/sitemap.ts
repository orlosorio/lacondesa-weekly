import type { MetadataRoute } from "next";
import { articles } from "@/content/journal";
import { members } from "@/content/team";
import { stories } from "@/content/collections";
import { HISTORIAS } from "@/lib/historias-data";
import { getAllRestaurants } from "@/lib/restaurants-service";
import { articleDates } from "@/lib/guide/dates";
import { guides, guidePath } from "@/lib/guide/guides";
import { origin, paths } from "@/lib/guide/paths";

export default function sitemap(): MetadataRoute.Sitemap {
  const modified = new Map<string, string | undefined>();
  for (const post of articles) {
    modified.set(
      "/blog/" + post.slug,
      articleDates(post.date, post.updated).dateModified,
    );
  }
  for (const guide of guides) {
    for (const lang of ["es", "en"] as const)
      modified.set(guidePath(guide, lang), guide.dateModified);
  }
  const editorial = [
    "/blog",
    "/contact",
    "/subscribe",
    "/advertise",
    "/archive",
    "/historias",
    "/stories",
    "/privacy",
    "/terms",
    ...HISTORIAS.map((h) => "/historias/" + h.slug),
    ...stories.map((s) => "/stories/" + s.slug),
    ...articles.map((a) => "/blog/" + a.slug),
    ...members.map((m) => "/team/" + m.slug),
    ...getAllRestaurants().map(
      (r) => "/spots/" + r.neighborhood.slug + "/" + r.slug,
    ),
  ];
  const urls = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const path of editorial)
    urls.set(path, { lastModified: modified.get(path), url: origin + path });
  for (const pair of paths) {
    const languages = {
      en: origin + pair.en,
      "es-MX": origin + pair.es,
      "x-default": origin + pair.en,
    };
    for (const path of [pair.en, pair.es])
      urls.set(path, {
        lastModified: modified.get(path),
        url: origin + path,
        alternates: { languages },
      });
  }
  return Array.from(urls.values());
}
