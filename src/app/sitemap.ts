import type { MetadataRoute } from "next";
import { getArticles, getListicleDates, getTeamMembers } from "@/sanity/fetch";
import { HISTORIAS } from "@/lib/historias-data";
import { getAllRestaurants } from "@/lib/restaurants-service";
import { client } from "@/sanity/client";
import { allHistoriaSlugsQuery } from "@/sanity/queries";
import { articleDates } from "@/lib/guide/dates";
import { guides, guidePath } from "@/lib/guide/guides";
import { origin, paths } from "@/lib/guide/paths";

export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, lists, team, restaurants, stories] = await Promise.all([
    getArticles(),
    getListicleDates(),
    getTeamMembers(),
    getAllRestaurants(),
    client.fetch<{ slug: string }[]>(allHistoriaSlugsQuery).catch(() => []),
  ]);
  const modified = new Map<string, string | undefined>();
  const posts =
    articles.sanityArticles?.filter((a) => a.hasBody && a.slug) ??
    articles.articles.filter((a) => a.body?.length);
  for (const post of posts)
    modified.set(
      "/blog/" + post.slug,
      articleDates(post.date, post._updatedAt).dateModified,
    );
  for (const list of lists)
    modified.set(
      "/lists/" + list.slug,
      articleDates(list.publishedAt, list._updatedAt).dateModified,
    );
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
    ...(stories ?? []).map((s) => "/stories/" + s.slug),
    ...posts.map((a) => "/blog/" + a.slug),
    ...team
      .filter((t) => t.slug && !t._id.startsWith("placeholder"))
      .map((t) => "/team/" + t.slug),
    ...lists.map((s) => "/lists/" + s.slug),
    ...restaurants.map((r) => "/spots/" + r.neighborhood.slug + "/" + r.slug),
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
