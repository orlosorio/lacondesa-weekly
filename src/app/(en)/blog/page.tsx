import { meta } from "@/lib/guide/metadata";
import { IllustratedHeading } from "@/components/guide/illustration";

import { getArticles } from "@/sanity/fetch";
import { getBlogPostImageUrl } from "@/lib/blog-images";
import { Crumbs } from "@/components/guide/shared";
import { BlogPageContent } from "@/components/blog-page-content";

export const metadata = meta(
  "en",
  "/blog",
  "The journal",
  "Dispatches on coffee, restaurants, culture and everyday life in Condesa and Roma Norte, Mexico City.",
);

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPage() {
  const { articles, sanityArticles, usingSanity } = await getArticles();

  const displayArticles = (usingSanity ? (sanityArticles ?? []) : articles).map(
    (a) => {
      const slug = a.slug as string;
      return {
        slug,
        title: a.title,
        excerpt: a.excerpt,
        category: a.category,
        date: usingSanity ? formatDate(a.date) : a.date,
        image: getBlogPostImageUrl(slug, a.image, 800),
      };
    },
  );

  return (
    <main className="guide shell interior journal-index" lang="en">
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
