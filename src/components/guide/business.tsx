import { businessPath } from "@/lib/guide/paths";
import type { Lang } from "@/lib/guide/places";
import { Crumbs, PageData } from "./shared";
import { IllustratedHeading } from "./illustration";
import BusinessForm from "./business-form";

export default function BusinessPage({ lang }: { lang: Lang }) {
  const es = lang === "es";
  return (
    <main className="guide shell interior business" lang={lang}>
      <PageData
        path={businessPath(lang)}
        name={es ? "Tu negocio en La Condesa" : "Your business in La Condesa"}
        type="ContactPage"
        lang={lang}
      />
      <Crumbs
        lang={lang}
        items={[[es ? "Para negocios" : "For businesses", businessPath(lang)]]}
      />
      <IllustratedHeading art="negocios">
        <h1>
          {es ? "Tu negocio en La Condesa" : "Your business in La Condesa"}
        </h1>
        <p className="deck">
          {es
            ? "¿Abriste una librería en la Roma? ¿Se acerca el aniversario de tu fonda en la Condesa? Cuéntanos qué pasa del otro lado del mostrador."
            : "Opening a bookshop in Roma? Celebrating a decade of serving lunch in Condesa? Tell us what’s happening on your side of the counter."}
        </p>
      </IllustratedHeading>
      <BusinessForm lang={lang} />
      <a href="/advertise" className="under">
        {es ? "Publicidad en el boletín (en inglés)" : "Newsletter advertising"}{" "}
        ↗
      </a>
    </main>
  );
}
