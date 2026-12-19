import { Illustration } from "./illustration";
import { DistrictSeal } from "./landmarks";
import { artPath } from "@/lib/guide/art";
import { Cover } from "./cover";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EmailSignup } from "@/components/email-signup";
import { JournalSelection } from "./journal";
import { guidePath, listsPath, guides } from "@/lib/guide/guides";
import { businessPath, areaPath, origin } from "@/lib/guide/paths";
import { areas, type Lang } from "@/lib/guide/places";
import { Cards, Areas, Heading, JsonLd } from "./shared";

export default function GuideHome({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const features = (
    [
      {
        art: "walk",
        area: "hipodromo",
        category: es ? "Paseos   /   Hipódromo" : "Walks   /   Hipódromo",
        title: es ? "Una vuelta por" : "A walk along",
        emphasis: "Avenida Ámsterdam",
      },
      {
        art: "patio",
        area: "condesa",
        category: es
          ? "Restaurantes   /   Condesa"
          : "Restaurants   /   Condesa",
        title: es ? "La hora de" : "A long lunch",
        emphasis: es ? "la sobremesa" : "in Condesa",
      },
      {
        art: "bar",
        area: "roma-norte",
        category: es
          ? "Bares   /   Roma y Condesa"
          : "Bars   /   Roma & Condesa",
        title: es ? "La última copa" : "After dark",
        emphasis: es ? "en el barrio" : "in the neighborhood",
      },
    ] as const
  ).map(({ art, area, ...story }) => ({
    ...story,
    href: guidePath(guides.find((g) => g.art === art)!, lang),
    image: artPath(art),
    mobile: artPath(art + "-mobile"),
    district: (
      <Link
        className="cover-seal"
        href={areaPath(area, lang)}
        aria-label={(es ? "Explora " : "Explore ") + areas[area].name}
        title={(es ? "Explora " : "Explore ") + areas[area].name}
      >
        <DistrictSeal area={area} />
      </Link>
    ),
  }));
  const selection = ["comedor", "estancia", "cruce"].map(
    (art) => guides.find((g) => g.art === art)!,
  );
  return (
    <main className="guide shell front" lang={lang}>
      <JsonLd
        value={{
          "@type": "WebSite",
          name: "La Condesa",
          url: origin,
          inLanguage: ["en", "es"],
        }}
      />
      <h1 className="sr-only">
        {es
          ? "La Condesa, guía de estilo de vida en la Ciudad de México"
          : "La Condesa, a Mexico City lifestyle guide"}
      </h1>
      <Cover lang={lang} stories={features} />
      <section className="band selection" id="guides">
        <Heading
          href={listsPath(lang)}
          label={es ? "Todas las guías" : "All guides"}
        >
          {es ? "Postales del barrio" : "Condesa postcards"}
        </Heading>
        <Cards items={selection} summaries lang={lang} />
      </section>
      <section className="outing">
        <Link href={guidePath(guides.find((g) => g.art === "market")!, lang)}>
          <Image
            src={artPath("market")}
            width={621}
            height={412}
            alt=""
            unoptimized
          />
          <div>
            <p className="kicker">
              {es ? "Más allá de la Condesa" : "Beyond Condesa"} &nbsp; / &nbsp;
              Roma Sur
            </p>
            <h2>
              {es
                ? "Del mercado al cine en la Roma Sur"
                : "A market, a movie and tacos in Roma Sur"}
            </h2>
            <p className="deck">
              {es
                ? "Una vuelta por los puestos de Medellín, una función en el Tonalá y tacos de pie en Monterrey."
                : "Browse the stalls at Mercado Medellín, catch a film at Cine Tonalá and finish with tacos on Monterrey."}
            </p>
            <span className="under">
              {es ? "Leer la guía" : "Read the guide"}{" "}
              <ArrowUpRight size={16} />
            </span>
          </div>
        </Link>
      </section>
      <Areas lang={lang} />
      <JournalSelection lang={lang} />
      <aside className="band business-invite">
        <Illustration art="negocios" priority={false} />
        <div>
          <p className="kicker">{es ? "Para negocios" : "For businesses"}</p>
          <h2>
            {es ? "¿Tienes un negocio en el barrio?" : "Run a local business?"}
          </h2>
          <p>
            {es
              ? "Solicita una ficha en el directorio, encarga contenido o comparte una noticia con la redacción."
              : "Request a listing, commission content or share news with our editors."}
          </p>
        </div>
        <Link className="pill" href={businessPath(lang)}>
          {es ? "Escríbenos" : "Get in touch"} <ArrowUpRight size={17} />
        </Link>
      </aside>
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
