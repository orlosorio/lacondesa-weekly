import {PageData} from "@/components/guide/shared";
import { meta } from "@/lib/guide/metadata";

import { JournalSelection } from "@/components/guide/journal";
import { IllustratedHeading } from "@/components/guide/illustration";
import { Crumbs } from "@/components/guide/shared";
import { EmailSignup } from "@/components/email-signup";
import { getArchiveIssues } from "@/sanity/fetch";

export const metadata = meta(
  "en",
  "/archive",
  "Newsletter archive",
  "Browse La Condesa Weekly, our Thursday newsletter, and recent stories from the neighborhood.",
);

export default async function ArchivePage() {
  const { issues, usingSanity } = await getArchiveIssues();
  return (
    <main lang="en" className="guide shell interior journal-index">
      <PageData path="/archive" name="Newsletter archive" type="CollectionPage"/>
      <Crumbs lang="en" items={[["Archive", "/archive"]]} />
      <IllustratedHeading art="letter">
        <h1>Newsletter archive</h1>
        <p className="deck">
          {usingSanity
            ? "An index of past editions of La Condesa Weekly."
            : "Past issues aren’t online yet. In the meantime, browse the latest stories from our journal."}
        </p>
      </IllustratedHeading>

      {/* Sanity stores issue titles and dates, without a web edition or body. */}
      {usingSanity && (
        <ol className="mb-12">
          {issues.map((issue) => (
            <li key={issue.slug} className="border-b border-border py-5">
              <p className="kicker">
                No. {issue.number} · {issue.date}
              </p>
              <h2 className="mt-2">{issue.title}</h2>
            </li>
          ))}
        </ol>
      )}

      <JournalSelection lang="en" />

      <section className="signup">
        <div>
          <h2>La Condesa Weekly</h2>
          <p>A free letter from the neighborhood every Thursday.</p>
        </div>
        <EmailSignup variant="hero" ctaText="Subscribe" />
      </section>
    </main>
  );
}
