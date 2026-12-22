import { pageSchema } from "@/lib/guide/schema";
import { articleDates, displayDate } from "@/lib/guide/dates";
import { Updated } from "@/components/guide/updated";
import { meta } from "@/lib/guide/metadata";
import { Byline, Disclosure } from "@/components/guide/transparency";
import { publisher } from "@/lib/guide/publisher";
import { JsonLd, Crumbs } from "@/components/guide/shared";
import { origin } from "@/lib/guide/paths";
import { notFound } from "next/navigation";
import { ArtImage } from "@/components/guide/art-image";
import Link from "next/link";
import { ArticleBody } from "@/components/portable-text";
import { getArticleBySlug, getArticleSlugs, getArticles } from "@/sanity/fetch";
import { articles as fallbackArticles } from "@/lib/data";
import { getBlogPostImageUrl } from "@/lib/blog-images";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { article, sanityArticle, usingSanity } = await getArticleBySlug(slug);
  const source = usingSanity ? sanityArticle : article;
  if (!source) return {};
  return meta(
    "en",
    "/blog/" + slug,
    source.title,
    source.excerpt || source.title,
    "article",
    undefined,
    articleDates(source.date, source._updatedAt),
  );
}

function renderStaticBody(body: string[]) {
  const elements: React.ReactNode[] = [];

  for (let i = 0; i < body.length; i++) {
    const text = body[i];
    if (text.startsWith("## ")) {
      elements.push(
        <h2
          key={`h2-${i}`}
          className="font-serif text-2xl font-semibold text-foreground mt-10 mb-4"
        >
          {text.slice(3)}
        </h2>,
      );
    } else if (text.startsWith('"')) {
      elements.push(
        <blockquote
          key={`bq-${i}`}
          className="border-l-4 border-primary pl-5 my-8 italic text-foreground"
        >
          <p>{text}</p>
        </blockquote>,
      );
    } else {
      elements.push(
        <p
          key={`p-${i}`}
          className="text-muted-foreground leading-relaxed mb-6 text-lg"
        >
          {text}
        </p>,
      );
    }
  }
  return elements;
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const { article, sanityArticle, usingSanity } = await getArticleBySlug(slug);

  if (!article && !sanityArticle) {
    notFound();
  }

  const source = usingSanity ? sanityArticle! : article!;
  const hasBody = usingSanity ? !!sanityArticle?.body : !!article?.body;

  if (!hasBody) {
    notFound();
  }

  const imageSrc = getBlogPostImageUrl(source.slug, source.image);

  /** Related stories exclude "New Openings" (separate carousel) for now. */
  const EXCLUDE_RELATED_CATEGORY = "New Openings";
  const { sanityArticles, usingSanity: hasSanityArticleList } =
    await getArticles();

  const relatedItems =
    hasSanityArticleList && sanityArticles?.length
      ? sanityArticles
          .filter(
            (a) =>
              a.slug !== slug &&
              a.category !== EXCLUDE_RELATED_CATEGORY &&
              a.hasBody,
          )
          .slice(0, 3)
          .map((a) => ({
            slug: a.slug,
            title: a.title,
            category: a.category,
            date: articleDates(a.date, a._updatedAt).dateModified,
            imageSrc: getBlogPostImageUrl(a.slug, a.image, 600),
          }))
      : fallbackArticles
          .filter(
            (a) =>
              a.slug !== slug &&
              a.category !== EXCLUDE_RELATED_CATEGORY &&
              Boolean(a.body?.length),
          )
          .slice(0, 3)
          .map((a) => ({
            slug: a.slug,
            title: a.title,
            category: a.category,
            date: articleDates(a.date, a._updatedAt).dateModified,
            imageSrc: getBlogPostImageUrl(a.slug, a.image, 600),
          }));

  const author = (
    source as
      | typeof sanityArticle
      | (typeof article & {
          author?: { _id: string; name: string; slug?: string | null } | null;
        })
  )?.author;
  const profile = author?.slug ? origin + "/team/" + author.slug : null;
  const dates = articleDates(source.date, source._updatedAt);
  const articleJsonLd = {
    ...pageSchema("/blog/" + slug, source.title, "en", "Article"),
    "@id": origin + "/blog/" + slug + "#article",
    articleSection: source.category,
    headline: source.title,
    description: source.excerpt,
    mainEntityOfPage: origin + "/blog/" + slug,
    image: new URL(imageSrc, origin).href,
    author: author?.name
      ? {
          "@type": "Person",
          name: author.name,
          ...(profile ? { url: profile, "@id": profile + "#person" } : {}),
        }
      : publisher,

    ...dates,
  };
  return (
    <>
      <main className="pt-20 lg:pt-24">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <JsonLd value={articleJsonLd} />
          <Crumbs
            lang="en"
            items={[
              ["The journal", "/blog"],
              [source.title, "/blog/" + slug],
            ]}
          />
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-5 font-mono text-xs text-muted-foreground">
              <span>{source.category}</span>
              {dates.datePublished &&
                (!dates.dateModified ||
                  displayDate(dates.datePublished, "en") !==
                    displayDate(dates.dateModified, "en")) && (
                  <time dateTime={dates.datePublished}>
                    Published {displayDate(dates.datePublished, "en")}
                  </time>
                )}
              {source.readTime && (
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  {source.readTime}
                </span>
              )}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-tight text-balance">
              {source.title}
            </h1>
            <Byline
              lang="en"
              author={author}
              dateModified={dates.dateModified}
            />
            {/curiosa/i.test(JSON.stringify(source.body)) && (
              <Disclosure lang="en" />
            )}
          </header>

          <div className="relative aspect-[16/9] mb-12 overflow-hidden">
            <ArtImage
              src={imageSrc}
              unoptimized={imageSrc.startsWith("/images/postales/")}
              alt={source.title}
              fill
              className="object-cover object-center"
              sizes="(max-width: 900px) 100vw, 900px"
              priority
            />
          </div>

          <div className="max-w-prose mx-auto">
            {usingSanity ? (
              <ArticleBody body={sanityArticle!.body as unknown[]} />
            ) : (
              <div className="prose-condesa">
                {renderStaticBody(article!.body!)}
              </div>
            )}
          </div>
        </article>

        {/* Related articles */}
        <section className="border-t border-border bg-secondary">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground mb-8">
              More from La Condesa Weekly
            </h2>
            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-14">
              {relatedItems.map((a) => (
                <Link
                  key={a.slug}
                  href={`/blog/${a.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <ArtImage
                      src={a.imageSrc}
                      unoptimized={a.imageSrc.startsWith("/images/postales/")}
                      alt={a.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                  </div>
                  <div className="mt-5">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="text-xs text-muted-foreground">
                        {a.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Updated lang="en" date={a.date} compact />
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                      {a.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
