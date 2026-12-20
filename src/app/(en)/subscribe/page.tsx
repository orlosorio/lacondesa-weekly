import {PageData} from "@/components/guide/shared";
import { meta } from "@/lib/guide/metadata";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EmailSignup } from "@/components/email-signup";
import { Illustration } from "@/components/guide/illustration";
import { Fan } from "@/components/guide/landmarks";
import { Crumbs } from "@/components/guide/shared";

export const metadata = meta(
  "en",
  "/subscribe",
  "Subscribe to La Condesa Weekly",
  "A free Thursday letter with neighborhood guides, new openings and weekend plans in La Condesa, Mexico City.",
);

export default function SubscribePage() {
  return (
    <main lang="en" className="guide shell interior">
      <PageData path="/subscribe" name="A letter from the neighborhood"/>
      <Crumbs lang="en" items={[["Subscribe", "/subscribe"]]} />
      <section className="signup letter">
        <div>
          <p className="kicker">
            <Fan />
            La Condesa Weekly
          </p>
          <h1>A letter from the neighborhood</h1>
          <p className="deck mb-7">
            Every Thursday we send you a few places to try, a story from the
            neighborhood and a plan for the weekend.
          </p>
          <EmailSignup variant="hero" ctaText="Subscribe" />
          <p className="mt-4 text-sm text-muted-foreground">
            Free. Unsubscribe anytime.
          </p>
          <Link className="under" href="/archive">
            Visit the archive <ArrowUpRight size={15} />
          </Link>
        </div>
        <Illustration art="letter" className="detail-art" />
      </section>
    </main>
  );
}
