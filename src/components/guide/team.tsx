import Link from "next/link";
import Image from "next/image";
import {
  getTeamMembers,
  getTeamMemberBySlug,
  getAuthorContent,
  type SanityTeamMember,
} from "@/sanity/fetch";
import { urlFor } from "@/sanity/image";
import {
  aboutPath,
  teamPath,
  authorPath,
  editors,
  editorFor,
} from "@/lib/guide/editors";
import { publisher, publication } from "@/lib/guide/publisher";
import { origin } from "@/lib/guide/paths";
import type { Lang } from "@/lib/guide/places";
import { Crumbs, JsonLd } from "./shared";
import { IllustratedHeading } from "./illustration";

type Editor = (typeof editors)[number];
type Props = { lang: Lang };
function portrait(member?: SanityTeamMember | null) {
  return member?.photo && typeof member.photo === "object"
    ? urlFor(member.photo).width(800).height(800).fit("crop").quality(88).url()
    : null;
}
function Photo({
  src,
  name,
  eager = false,
}: {
  src: string | null;
  name: string;
  eager?: boolean;
}) {
  return src ? (
    <Image
      src={src}
      priority={eager}
      width={800}
      height={800}
      alt={name}
      className="editor-portrait"
      sizes="(max-width: 650px) 80vw, 410px"
    />
  ) : null;
}
export async function Team({ lang }: Props) {
  const es = lang === "es";
  const title = es ? "Equipo" : "Team";
  const people = await getTeamMembers();
  const contributors = people.filter(
    (p) => p.slug && !editorFor(p.slug) && !p._id.startsWith("placeholder"),
  );
  return (
    <main className="guide shell interior" lang={lang}>
      <Crumbs lang={lang} items={[[title, teamPath(lang)]]} />
      <JsonLd
        value={{
          "@type": "CollectionPage",
          name: title,
          url: origin + teamPath(lang),
          about: publication,
        }}
      />
      <IllustratedHeading art="cafeteria">
        <h1>{es ? "Detrás de La Condesa" : "The people behind La Condesa"}</h1>
        <p className="deck">
          {es
            ? "Somos Orlando Osorio y Mónica Belot. Hacemos esta guía desde la Ciudad de México. Nos interesa tanto la mesa de un café como la historia de quien lo abrió."
            : "We’re Orlando Osorio and Mónica Belot. We put this guide together in Mexico City. We’re as curious about the person who opened a café as we are about the tables by its windows."}
        </p>
      </IllustratedHeading>
      <div className="editors-grid">
        {editors.map((e) => {
          const member = people.find((p) => p.slug === e.slug);
          return (
            <Link href={authorPath(e.slug, lang)} key={e.slug}>
              <Photo src={portrait(member)} name={e.name} />
              <p className="kicker">{e.role[lang]}</p>
              <h2>{e.name}</h2>
              <p>{e.intro[lang]}</p>
              <span className="under">
                {es ? "Perfil y publicaciones" : "Profile and work"} ↗
              </span>
            </Link>
          );
        })}
      </div>
      {contributors.length > 0 && (
        <section className="band">
          <h2>{es ? "Colaboradores" : "Contributors"}</h2>
          <div className="contributors">
            {contributors.map((c) => (
              <Link href={"/team/" + c.slug} key={c._id}>
                <Photo src={portrait(c)} name={c.name} />
                <h3>{c.name} ↗</h3>
                <p>{es ? "Perfil en inglés" : c.role}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
      <Link className="under" href={aboutPath(lang) + "#editorial"}>
        {es ? "Cómo se hace la guía" : "How the guide comes together"} ↗
      </Link>
    </main>
  );
}

export async function EditorPage({
  lang,
  editor: e,
}: Props & { editor: Editor }) {
  const es = lang === "es";
  const member = await getTeamMemberBySlug(e.slug);
  const photo = portrait(member);
  const work = member ? await getAuthorContent(member._id) : null;
  const pieces = work
    ? [...work.articles, ...work.listicles].filter((item) => item.slug)
    : [];
  const path = authorPath(e.slug, lang);
  const other = editors.find((person) => person.slug !== e.slug)!;
  return (
    <main className="guide shell interior" lang={lang}>
      <Crumbs
        lang={lang}
        items={[
          [es ? "Equipo" : "Team", teamPath(lang)],
          [e.name, path],
        ]}
      />
      <JsonLd
        value={{
          "@type": "ProfilePage",
          url: origin + path,
          inLanguage: es ? "es-MX" : "en",
          mainEntity: {
            "@type": "Person",
            "@id": origin + authorPath(e.slug, "en") + "#person",
            name: e.name,
            jobTitle: e.role[lang],
            description: e.intro[lang],
            url: origin + path,
            ...(photo ? { image: photo } : {}),
            sameAs: e.sameAs,
            memberOf: publisher,
            knowsAbout: e.topics[lang].split(", "),
          },
        }}
      />
      <article className="editor-profile">
        <header>
          <Photo eager src={photo} name={e.name} />
          <div>
            <p className="kicker">{e.role[lang]}</p>
            <h1>{e.name}</h1>
            <p className="deck">{e.intro[lang]}</p>
            <div className="editor-links">
              {e.links.map(([label, url]) => (
                <a href={url} key={url}>
                  {label} ↗
                </a>
              ))}
            </div>
          </div>
        </header>
        <section className="about-row">
          <h2>{es ? "Trayectoria" : "Background"}</h2>
          <div>
            {e.biography.map((p) => (
              <p key={p.en}>{p[lang]}</p>
            ))}
            <p>
              <strong>{es ? "Temas que cubre" : "Coverage"}</strong>
              <br />
              {e.topics[lang]}.
            </p>
          </div>
        </section>
        <section className="about-row">
          <h2>{es ? "Publicaciones" : "Selected work"}</h2>
          <div>
            {pieces.map((item) => (
              <p key={item._id}>
                <Link
                  href={
                    (item._type === "article" ? "/blog/" : "/lists/") +
                    item.slug
                  }
                >
                  {item.title} ↗
                </Link>
              </p>
            ))}
            {e.slug === "monica-belot" ? (
              <>
                <p>
                  <a href={e.links[0][1]}>
                    {es
                      ? "Crónicas y guías gastronómicas en Mexico News Daily"
                      : "Food writing and city guides for Mexico News Daily"}{" "}
                    ↗
                  </a>
                </p>
                <p>
                  <a href={e.links[1][1]}>
                    {es
                      ? "Textos publicados en Curiosa Café"
                      : "Writing for Curiosa Café"}{" "}
                    ↗
                  </a>
                </p>
              </>
            ) : (
              <p>
                <a href="https://www.orlandosorio.com/">
                  {es
                    ? "Ensayos y conversaciones de Accionables"
                    : "Essays and Accionables podcast conversations"}{" "}
                  ↗
                </a>
              </p>
            )}
          </div>
        </section>
      </article>
      <div className="editor-links">
        <Link href={authorPath(other.slug, lang)}>{other.name} ↗</Link>
        <Link href={aboutPath(lang) + "#editorial"}>
          {es ? "Criterio editorial" : "Editorial approach"} ↗
        </Link>
        <Link href="/contact">
          {es ? "Enviar una corrección" : "Suggest a correction"} ↗
        </Link>
      </div>
    </main>
  );
}
