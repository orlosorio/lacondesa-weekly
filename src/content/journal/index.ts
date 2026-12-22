import { articles as legacyArticles } from "@/lib/data";
import coffee from "./best-coffee-shops-condesa-roma-cdmx.json";
import smoothies from "./best-smoothies-la-condesa-mexico-city-2026-guide.json";
import healthyPlaces from "./best-healthy-places-to-eat-mexico-city-2026.json";
import breakfast from "./best-healthy-breakfast-spots-condesa-2026.json";

type Span = string | { bold: string } | { text: string; href: string };
export type Block =
  | string
  | Span[]
  | { heading: string }
  | { quote: string }
  | { alt: string; src?: string; caption?: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  updated?: string;
  author?: string;
  readTime: string;
  art: string;
  body: Block[];
};

// The order here also sets the order on the journal and newsletter archive.
export const articles: Article[] = [
  coffee,
  smoothies,
  healthyPlaces,
  breakfast,
];

// Older direct links remain readable without adding them to the journal index.
const legacyArt = new Map([
  ["new-natural-wine-bar-tamaulipas", "wine"],
  ["weekend-market-parque-mexico", "flowers"],
  ["hidden-japanese-cafe-roma-norte", "pour"],
]);

export function articleFor(slug: string): Article | undefined {
  const article = articles.find((a) => a.slug === slug);
  if (article) return article;
  const old = legacyArticles.find((a) => a.slug === slug);
  if (!old?.body?.length) return;
  return {
    ...old,
    art: legacyArt.get(slug) ?? "news",
    body: old.body.map((text) => {
      if (text.startsWith("## ")) return { heading: text.slice(3) };
      if (text.startsWith('"')) return { quote: text };
      return text;
    }),
  };
}
