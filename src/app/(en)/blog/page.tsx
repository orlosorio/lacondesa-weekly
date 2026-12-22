import { articleDates } from "@/lib/guide/dates";
import { meta } from "@/lib/guide/metadata";
import { IllustratedHeading } from "@/components/guide/illustration";

import { articles } from "@/content/journal";
import { artPath } from "@/lib/guide/art";
import { Crumbs, IndexData } from "@/components/guide/shared";
import { BlogPageContent } from "@/components/blog-page-content";

export const metadata = meta(
  "en",
  "/blog",
  "The journal",
  "Dispatches on coffee, restaurants, culture and everyday life in Condesa and Roma Norte, Mexico City.",
);

export default function BlogPage() {
  const displayArticles = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    category: a.category,
    date: articleDates(a.date, a.updated).dateModified,
    image: artPath(a.art),
  }));

  return (
    <main className="guide shell interior journal-index" lang="en">
      <IndexData
        collection
        path="/blog"
        name="The journal"
        items={displayArticles.map((a) => ({
          name: a.title,
          href: "/blog/" + a.slug,
        }))}
      />
      <Crumbs lang="en" items={[["Journal", "/blog"]]} />
      <IllustratedHeading art="news">
        <h1>The journal</h1>
        <p className="deck">
          People, places and restaurant reviews from the streets around Parque
          México and beyond.
        </p>
      </IllustratedHeading>
      <BlogPageContent articles={displayArticles} />
    </main>
  );
}
