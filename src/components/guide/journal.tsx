import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/content/journal";
import type { Lang } from "@/lib/guide/places";
import { Heading } from "./shared";

export function JournalSelection({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const posts = articles.slice(0, 4);
  if (!posts?.length) return null;
  return (
    <section className="band" id="journal">
      <Heading href="/blog" label={es ? "Ver revista" : "All stories"}>
        {es ? "La revista en inglés" : "From the journal"}
      </Heading>
      <div className="journal" lang="en">
        {posts.map((p) => (
          <Link key={p.slug} href={"/blog/" + p.slug}>
            <p className="kicker">
              {p.category} · {p.readTime}
            </p>
            <h3>{p.title}</h3>
            <ArrowUpRight size={20} />
          </Link>
        ))}
      </div>
    </section>
  );
}
