import { publication } from "@/lib/guide/publisher";
import { Photograph } from "./photo";
import { photos } from "@/lib/guide/photos";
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
        art: "cruce",
        photo: photos.turquesa,
        area: "condesa",
        description: es
          ? "Del Parque España a los estantes de Casa Bosques. Cinco paradas a pie y una mesa para comer en Durango."
          : "From the shade of Parque España to the bookshelves of Casa Bosques. Five stops on foot, with lunch on Durango.",
        title: es ? "De la Condesa" : "From Condesa",
        emphasis: es ? "a la Roma" : "to Roma Norte",
      },
      {
        art: "comedor",
        photo: photos.maximo,
        area: "roma-norte",
        description: es
          ? "Pasta en Rosetta, pescado al centro en Contramar y en Máximo, lo que trajo el mercado esa mañana."
          : "Handmade pasta at Rosetta, a whole fish to share at Contramar and the morning’s market finds at Máximo.",
        title: es ? "Cinco mesas" : "Five tables",
        emphasis: es ? "en la Roma" : "in Roma Norte",
      },
      {
        art: "angel",
        photo: photos.cruce,
        area: "reforma",
        description: es
          ? "Cuatro paradas por Paseo de la Reforma, de la columna de la Independencia al mirador del Castillo."
          : "Four stops along Paseo de la Reforma, from the Independence monument to the view from the castle.",
        title: es ? "Del Ángel" : "From the Ángel",
        emphasis: es ? "a Chapultepec" : "to Chapultepec",
      },
    ] as const
  ).map(({ art, area, ...story }) => ({
    ...story,
    href: guidePath(guides.find((g) => g.art === art)!, lang),
    district: areas[area].name,
    neighborhood: areaPath(area, lang),
  }));
  const selection = ["coffee", "tacos", "walk"].map(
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
          <Link prefetch={false} className="under" href={listsPath(lang)}>
            {es ? "Ver todas" : "All guides"} <ArrowUpRight size={16} />
          </Link>
        </div>
        <Cards items={selection} lang={lang} />
      </section>
      <section className="band local-index" id="barrios">
        <div>
          <div className="section-heading">
            <h2>{es ? "Por colonia" : "Neighborhoods"}</h2>
            <Link prefetch={false} className="under" href={directoryPath(lang)}>
              {es ? "Directorio" : "Directory"} <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="district-list">
            {areaKeys.map((area) => (
              <Link prefetch={false} key={area} href={areaPath(area, lang)}>
                {areas[area].name}
                <ArrowUpRight size={18} strokeWidth={1.3} />
              </Link>
            ))}
          </div>
        </div>
        <Photograph
          photo={photos.ventana}
          lang={lang}
          className="district-photo"
        />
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
          <Link prefetch={false} href="/archive">
            {es ? "Archivo en inglés" : "Browse the archive"} ↗
          </Link>
        </div>
      </section>
      <aside className="business-invite">
        <Link prefetch={false} className="under" href={businessPath(lang)}>
          {es
            ? "¿Tienes un negocio en el barrio? Escríbenos"
            : "Run a local business? Get in touch"}{" "}
          <ArrowUpRight size={16} />
        </Link>
      </aside>
    </main>
  );
}
