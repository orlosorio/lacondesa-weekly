import { notFound } from "next/navigation";
import { EditorPage } from "@/components/guide/team";
import { editors, editorFor } from "@/lib/guide/editors";
import { meta, editorMeta } from "@/lib/guide/metadata";
import { publisher } from "@/lib/guide/publisher";
import { JsonLd } from "@/components/guide/shared";
import { articles } from "@/content/journal";
import { members, memberFor, type TeamMember } from "@/content/team";
import { artPath } from "@/lib/guide/art";
import { origin } from "@/lib/guide/paths";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArticleBody } from "@/components/article-body";
import { Twitter, Instagram, Linkedin, Globe } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function buildDescription(member: TeamMember) {
  const bio = member.fullBio?.[0]?.trim();
  return member.tagline?.trim() || bio || member.bio || member.name;
}

export function generateStaticParams() {
  const slugs = new Set([...editors, ...members].map((m) => m.slug));
  return Array.from(slugs, (slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const editor = editorFor(slug);
  if (editor) return editorMeta(editor, "en");
  const member = memberFor(slug);
  if (!member) notFound();
  return meta(
    "en",
    "/team/" + slug,
    member.name + " · " + member.role,
    buildDescription(member),
    "profile",
    member.shareImage ? origin + member.shareImage : undefined,
  );
}

function ExpertiseChips({ items }: { items?: string[] | null }) {
  if (!items || items.length === 0) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] bg-muted text-muted-foreground rounded-full"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function TeamMemberPage({ params }: PageProps) {
  const { slug } = await params;
  const editor = editorFor(slug);
  if (editor) return <EditorPage lang="en" editor={editor} />;
  const member = memberFor(slug);
  if (!member) notFound();

  const allPieces = articles.filter((article) => article.author === slug);
  const piecesCount = allPieces.length;
  const photoUrl = member.photo;
  const photoAlt = member.alt || member.name + ", " + member.role;

  const currentYear = new Date().getFullYear();
  const yearsCovering =
    typeof member.yearsActive === "number" &&
    member.yearsActive > 1900 &&
    member.yearsActive <= currentYear
      ? currentYear - member.yearsActive + 1
      : null;

  const profileUrl = `https://lacondesa.mx/team/${slug}`;
  const description = buildDescription(member) ?? "";
  const sameAs = [
    member.twitterUrl,
    member.instagramUrl,
    member.linkedinUrl,
    member.personalWebsite,
  ].filter(Boolean) as string[];

  const personJsonLd = {
    "@id": profileUrl + "#person",
    "@type": "Person",
    name: member.name,
    jobTitle: member.role,
    description,
    url: profileUrl,
    image: origin + photoUrl,
    memberOf: publisher,
    ...(sameAs.length ? { sameAs } : {}),
  };

  const featured = allPieces.slice(0, 6);

  return (
    <main className="min-h-screen bg-background pt-20 lg:pt-24">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
        <JsonLd
          value={{
            "@type": "ProfilePage",
            url: profileUrl,
            mainEntity: personJsonLd,
          }}
        />
        <Link href="/team" className="he-text-link mb-7">
          ← Editorial team
        </Link>

        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end gap-8 md:gap-10 mb-12 lg:mb-16">
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-xl overflow-hidden bg-muted">
            {photoUrl ? (
              <Image
                src={photoUrl}
                alt={photoAlt}
                width={560}
                height={560}
                className="h-full w-full object-cover object-center"
                sizes="(max-width: 768px) 50vw, 280px"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-4xl font-serif text-muted-foreground/60">
                {member.name.charAt(0)}
              </div>
            )}
          </div>

          <div className="flex-1">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-muted-foreground mb-2">
              La Condesa Editorial Team
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">
              {member.name}
            </h1>
            <p className="mt-2 text-xs font-medium tracking-[0.18em] uppercase text-muted-foreground">
              {member.role}
            </p>
            {member.tagline && (
              <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                {member.tagline}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              {yearsCovering && (
                <span>
                  Covering La Condesa for <strong>{yearsCovering}</strong>{" "}
                  {yearsCovering === 1 ? "year" : "years"}
                </span>
              )}
              {piecesCount > 0 && (
                <span>
                  <strong>{piecesCount}</strong>{" "}
                  {piecesCount === 1 ? "piece" : "pieces"} published
                </span>
              )}
            </div>

            <ExpertiseChips items={member.expertise ?? undefined} />

            {(member.twitterUrl ||
              member.instagramUrl ||
              member.linkedinUrl ||
              member.personalWebsite) && (
              <div className="mt-5 flex flex-wrap items-center gap-3 text-muted-foreground">
                {member.twitterUrl && (
                  <Link
                    href={member.twitterUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-muted transition-colors"
                    aria-label="Twitter profile"
                  >
                    <Twitter className="h-4 w-4" />
                  </Link>
                )}
                {member.instagramUrl && (
                  <Link
                    href={member.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-muted transition-colors"
                    aria-label="Instagram profile"
                  >
                    <Instagram className="h-4 w-4" />
                  </Link>
                )}
                {member.linkedinUrl && (
                  <Link
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-muted transition-colors"
                    aria-label="LinkedIn profile"
                  >
                    <Linkedin className="h-4 w-4" />
                  </Link>
                )}
                {member.personalWebsite && (
                  <Link
                    href={member.personalWebsite}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-muted transition-colors"
                    aria-label="Personal website"
                  >
                    <Globe className="h-4 w-4" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </header>

        {/* Full bio */}
        {(member.fullBio && member.fullBio.length > 0) || member.bio ? (
          <section className="mb-12 lg:mb-16">
            <h2 className="font-serif text-xl lg:text-2xl font-semibold text-foreground mb-4">
              About {member.name}
            </h2>
            {member.fullBio && member.fullBio.length > 0 ? (
              <div className="prose-condesa max-w-none text-muted-foreground">
                <ArticleBody body={member.fullBio} />
              </div>
            ) : (
              <p className="text-muted-foreground leading-relaxed">
                {member.bio}
              </p>
            )}
          </section>
        ) : null}

        {/* Credentials */}
        {member.credentials && member.credentials.length > 0 && (
          <section className="mb-12 lg:mb-16">
            <h2 className="font-serif text-xl lg:text-2xl font-semibold text-foreground mb-4">
              Credentials &amp; background
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {member.credentials.map((credential) => (
                <li key={credential} className="flex gap-2">
                  <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>{credential}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Author statement */}
        {member.authorStatement && (
          <section className="mb-12 lg:mb-16">
            <h2 className="font-serif text-xl lg:text-2xl font-semibold text-foreground mb-4">
              About their perspective
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {member.authorStatement}
            </p>
          </section>
        )}

        {/* Featured work */}
        {featured.length > 0 && (
          <section className="mb-12 lg:mb-16">
            <h2 className="font-serif text-xl lg:text-2xl font-semibold text-foreground mb-4">
              Featured coverage
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {featured.map((item) => {
                const href = "/blog/" + item.slug;
                const cardImage = artPath(item.art);
                return (
                  <Link
                    key={item.slug}
                    href={href}
                    className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm hover:shadow-lg transition-shadow"
                  >
                    {cardImage && (
                      <div className="relative aspect-[4/3] bg-muted">
                        <Image
                          src={cardImage}
                          unoptimized={cardImage.startsWith(
                            "/images/postales/",
                          )}
                          alt={item.title}
                          width={600}
                          height={400}
                          className="h-full w-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground mb-1">
                        {item.category || "Story"}
                      </p>
                      <h3 className="font-serif text-lg font-semibold text-foreground group-hover:underline underline-offset-4 decoration-[1px]">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <Link className="he-text-link mb-6" href="/about#editorial">
          Our editorial approach ↗
        </Link>
        {/* Full archive */}
        {allPieces.length > 0 && (
          <section className="border-t border-border pt-8 lg:pt-10">
            <h2 className="font-serif text-xl lg:text-2xl font-semibold text-foreground mb-4">
              Full archive
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {allPieces.map((item) => {
                const href = "/blog/" + item.slug;
                return (
                  <li key={item.slug}>
                    <Link
                      href={href}
                      className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 hover:text-foreground"
                    >
                      <span className="font-medium text-foreground">
                        {item.title}
                      </span>
                      <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                        {item.category || "Story"}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
}
