import type { MetadataRoute } from "next";
import { getArticles, getListicleSlugs, getTeamMembers } from "@/sanity/fetch";
import { HISTORIAS } from "@/lib/historias-data";
import { getAllRestaurants } from "@/lib/restaurants-service";
import { client } from "@/sanity/client";
import { allHistoriaSlugsQuery } from "@/sanity/queries";
import { origin, paths } from "@/lib/guide/paths";

export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, lists, team, restaurants, stories] = await Promise.all([
    getArticles(),
    getListicleSlugs(),
    getTeamMembers(),
    getAllRestaurants(),
    client.fetch<{ slug: string }[]>(allHistoriaSlugsQuery).catch(() => []),
  ]);
  const editorial = [
    "/about",
    "/blog",
    "/team",
    "/contact",
    "/subscribe",
    "/submit",
    "/nueva-apertura",
    "/advertise",
    "/archive",
    "/historias",
    "/stories",
    "/privacy",
    "/terms",
    ...HISTORIAS.map((h) => "/historias/" + h.slug),
    ...(stories ?? []).map((s) => "/stories/" + s.slug),
    ...(articles.sanityArticles ?? [])
      .filter((a) => a.hasBody && a.slug)
      .map((a) => "/blog/" + a.slug),
    ...team
      .filter((t) => t.slug && !t._id.startsWith("placeholder"))
      .map((t) => "/team/" + t.slug),
    ...lists.map((s) => "/lists/" + s),
    ...restaurants.map((r) => "/spots/" + r.neighborhood.slug + "/" + r.slug),
  ];
  const urls = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const path of editorial) urls.set(path, { url: origin + path });
  for (const pair of paths) {
    const languages = {
      en: origin + pair.en,
      "es-MX": origin + pair.es,
      "x-default": origin + pair.en,
    };
    for (const path of [pair.en, pair.es])
      urls.set(path, { url: origin + path, alternates: { languages } });
  }
  return Array.from(urls.values());
}
