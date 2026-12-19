import { publication } from "@/lib/guide/publisher";
import { Illustration } from "./illustration";
import { artPath } from "@/lib/guide/art";
import { Cover } from "./cover";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EmailSignup } from "@/components/email-signup";
import {
  guidePath,
  directoryPath,
  listsPath,
  guides,
} from "@/lib/guide/guides";
import { businessPath, areaPath, origin } from "@/lib/guide/paths";
import { areas, areaKeys, type Lang } from "@/lib/guide/places";
import { Cards, JsonLd } from "./shared";

export default function GuideHome({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const features = (
    [
      {
        art: "walk",
        area: "hipodromo",
        description: es
          ? "Sigue la curva del antiguo hipódromo entre jacarandas, pequeñas plazas y una parada para comer."
          : "Follow the old racetrack past jacarandas and small plazas, with a stop for lunch along the way.",
        title: es ? "Una vuelta por" : "A walk along",
        emphasis: "Avenida Ámsterdam",
      },
      {
        art: "patio",
        area: "condesa",
        description: es
          ? "Cuatro mesas para pedir al centro y dejar que la comida se alargue hasta la tarde."
          : "Four tables to share a few plates and let lunch stretch into the afternoon.",
        title: es ? "La hora de" : "A long lunch",
        emphasis: es ? "la sobremesa" : "in Condesa",
      },
      {
        art: "bar",
        area: "roma-norte",
        description: es
          ? "De una barra íntima en la Condesa a los cocteles de la Casa de las Brujas en la Roma."
          : "From a small bar in Condesa to cocktails at the Casa de las Brujas in Roma Norte.",
        title: es ? "La última copa" : "After dark",
        emphasis: es ? "en el barrio" : "in the neighborhood",
      },
    ] as const
  ).map(({ art, area, ...story }) => ({
    ...story,
    href: guidePath(guides.find((g) => g.art === art)!, lang),
    image: artPath(art),
    mobile: artPath(art + "-mobile"),
    district: areas[area].name,
    neighborhood: areaPath(area, lang),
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
          url: origin + "/",
          "@id": origin + "/#website",
          publisher: publication,
          alternateName: "lacondesa.mx",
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
        <div className="section-heading">
          <h2>{es ? "Nuestra selección" : "Selected guides"}</h2>
          <Link className="under" href={listsPath(lang)}>
            {es ? "Ver todas" : "All guides"} <ArrowUpRight size={16} />
          </Link>
        </div>
        <Cards items={selection} lang={lang} />
      </section>
      <section className="band local-index" id="barrios">
        <div>
          <div className="section-heading">
            <h2>{es ? "Por colonia" : "Neighborhoods"}</h2>
            <Link className="under" href={directoryPath(lang)}>
              {es ? "Directorio" : "Directory"} <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="district-list">
            {areaKeys.map((area) => (
              <Link key={area} href={areaPath(area, lang)}>
                {areas[area].name}
                <ArrowUpRight size={18} strokeWidth={1.3} />
              </Link>
            ))}
          </div>
        </div>
        <Link
          href={directoryPath(lang)}
          aria-label={es ? "Abrir directorio" : "Browse the directory"}
        >
          <Illustration art="roma" className="district-view" priority={false} />
        </Link>
      </section>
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
      <aside className="business-invite">
        <Link className="under" href={businessPath(lang)}>
          {es
            ? "¿Tienes un negocio en el barrio? Escríbenos"
            : "Run a local business? Get in touch"}{" "}
          <ArrowUpRight size={16} />
        </Link>
      </aside>
    </main>
  );
}
