import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Search } from "lucide-react";
import { EmailSignup } from "@/components/email-signup";
import { getArticles } from "@/sanity/fetch";
import { directoryPath, listsPath, guides } from "@/lib/guide/guides";
import { artPath, origin } from "@/lib/guide/paths";
import { type Lang } from "@/lib/guide/places";
import { Cards, Areas, Heading, JsonLd } from "./shared";

export default async function GuideHome({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const { sanityArticles } = await getArticles();
  const posts = sanityArticles?.filter((post) => post.hasBody).slice(0, 4);
  const search = es ? "Busca un lugar o colonia" : "Search places or areas";
  return (
    <main className="guide shell" lang={lang}>
      <JsonLd
        value={{
          "@type": "WebSite",
          name: "La Condesa",
          url: origin,
          inLanguage: ["en", "es"],
        }}
      />
      <section className="hero">
        <div className="intro">
          <p className="kicker">
            <MapPin size={15} strokeWidth={2.3} />
            {es ? "Ciudad de México" : "Mexico City"}
          </p>
          <h1>
            {es ? "Tu guía de" : "Your guide to"} <br />
            <em>{es ? "la Condesa" : "La Condesa"}</em>
            <span>.</span>
          </h1>
          <p className="deck">
            {es
              ? "Cafés, restaurantes y paseos por la Condesa, la Roma y el Paseo de la Reforma."
              : "Local cafés, restaurants and walks in Condesa, Roma Norte and along Paseo de la Reforma."}
          </p>
          <form action={directoryPath(lang)} role="search">
            <Search size={21} aria-hidden />
            <input
              name="q"
              type="search"
              aria-label={search}
              placeholder={search}
            />
            <button aria-label={es ? "Buscar" : "Search"}>
              <ArrowRight size={23} />
            </button>
          </form>
          <div className="popular">
            <span>{es ? "Populares" : "Popular"}</span>
            {[
              ["cafes", es ? "Cafeterías" : "Cafés"],
              ["food", es ? "Restaurantes" : "Restaurants"],
              ["parks", es ? "Parques" : "Parks"],
              ["bars", es ? "Bares" : "Bars"],
            ].map(([slug, label]) => (
              <Link href={directoryPath(lang) + "?category=" + slug} key={slug}>
                {label}
              </Link>
            ))}
          </div>
        </div>
        <Image
          src={artPath("condesa")}
          width={1536}
          height={1024}
          alt={
            es
              ? "Una ciclista entre jacarandas y edificios art déco con el Ángel al fondo"
              : "A cyclist passing a jacaranda tree and Art Deco café with the Ángel in the distance"
          }
          className="city"
          sizes="(max-width: 760px) 95vw, (max-width: 1350px) 50vw, 675px"
          priority
        />
      </section>
      <section className="band" id="guides">
        <Heading
          href={listsPath(lang)}
          label={es ? "Todas las guías" : "All guides"}
        >
          {es ? "Guías de barrio" : "Neighborhood guides"}
        </Heading>
        <Cards items={guides.slice(0, 4)} lang={lang} />
      </section>
      <Areas lang={lang} />
      {posts?.length ? (
        <section className="band" id="journal">
          <Heading href="/blog" label={es ? "Ver revista" : "All stories"}>
            {es ? "De la revista en inglés" : "From the journal"}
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
      ) : null}
      <section className="signup" id="newsletter">
        <div>
          <p className="kicker">La Condesa Weekly</p>
          <h2>
            {es ? "Una carta del barrio" : "A letter from the neighborhood"}
          </h2>
          <p>
            {es
              ? "Guías y recomendaciones en inglés cada jueves."
              : "A few places and stories for your Thursday inbox."}
          </p>
        </div>
        <div>
          <EmailSignup
            variant="hero"
            ctaText={es ? "Suscríbeme" : "Subscribe"}
            lang={lang}
          />
          <Link href="/archive">
            {es ? "Archivo en inglés" : "Browse the archive"} ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
