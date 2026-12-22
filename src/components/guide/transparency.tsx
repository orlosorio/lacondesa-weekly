import { Updated } from "./updated";
import Link from "next/link";
import { aboutPath, teamPath, editorFor } from "@/lib/guide/editors";
import type { Lang } from "@/lib/guide/places";

export function Byline({
  lang,
  author,
  dateModified,
}: {
  lang: Lang;
  dateModified?: string;
  author?: { name: string; slug?: string | null } | null;
}) {
  const es = lang === "es";
  return (
    <div className="editor-credit">
      <Link
        prefetch={false}
        href={author?.slug ? "/team/" + author.slug : teamPath(lang)}
      >
        {author?.name
          ? (es ? "Por " : "By ") +
            (editorFor(author.slug)?.name || author.name)
          : es
            ? "Redacción de La Condesa"
            : "La Condesa editorial team"}
      </Link>
      <Link prefetch={false} href={aboutPath(lang) + "#editorial"}>
        {es ? "Cómo elegimos" : "How we choose"}
      </Link>
      <Updated lang={lang} date={dateModified} />
    </div>
  );
}

export function Disclosure({ lang }: { lang: Lang }) {
  return (
    <aside className="affiliation">
      {lang === "es"
        ? "Mónica Belot fundó Curiosa y Orlando Osorio apoya su operación y su sitio web. Ambos forman parte del equipo de esta guía."
        : "Mónica Belot founded Curiosa. Orlando Osorio helps with its operations and website. Both are on the team behind this guide."}{" "}
      <Link prefetch={false} href={aboutPath(lang) + "#editorial"}>
        {lang === "es" ? "Criterio editorial" : "Editorial approach"} ↗
      </Link>
    </aside>
  );
}
