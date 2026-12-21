import Link from "next/link";
import { aboutPath, authorPath, teamPath } from "@/lib/guide/editors";
import { businessPath, origin } from "@/lib/guide/paths";
import { publication } from "@/lib/guide/publisher";
import type { Lang } from "@/lib/guide/places";
import { Crumbs, JsonLd } from "./shared";
import { IllustratedHeading } from "./illustration";
import { Partners } from "./partners";
import { EmailSignup } from "@/components/email-signup";

export default function About({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const title = es ? "Sobre La Condesa" : "About La Condesa";
  const path = aboutPath(lang);
  return (
    <main lang={lang} className="guide shell interior">
      <Crumbs lang={lang} items={[[es ? "Nosotros" : "About", path]]} />
      <JsonLd
        value={{
          "@type": "AboutPage",
          name: title,
          url: origin + path,
          inLanguage: es ? "es-MX" : "en",
          mainEntity: publication,
        }}
      />
      <IllustratedHeading art="park">
        <h1>{title}</h1>
        <p className="deck">
          {es
            ? "Una guía local para decidir dónde comer, qué visitar y por qué calle volver a casa en la Condesa y la Roma."
            : "A local guide to where to eat, what to see and which street to take home in Condesa and Roma."}
        </p>
      </IllustratedHeading>
      <div className="about-copy">
        <section className="about-row">
          <h2>{es ? "Quiénes somos" : "Who we are"}</h2>
          <div>
            <p>
              {es ? "Somos " : "We’re "}
              <Link href={authorPath("orlando-osorio", lang)}>
                Orlando Osorio
              </Link>
              {es ? " y " : " and "}
              <Link href={authorPath("monica-belot", lang)}>Mónica Belot</Link>
              {es
                ? ". Publicamos una guía bilingüe de la Condesa, la Roma y el corredor de Reforma en la Ciudad de México. Orlando se ocupa de la edición y el directorio. Mónica aporta su experiencia como escritora de gastronomía y dueña de un café en la Hipódromo."
                : ". We publish a bilingual guide to Condesa, Roma and the streets along Reforma in Mexico City. Orlando edits the guide and builds the directory. Mónica brings her experience as a food writer and café owner in Hipódromo."}
            </p>
            <p>
              {es
                ? "En nuestras páginas encontrarás desde una ruta para ver las fachadas art déco alrededor del Parque México hasta dónde desayunar antes de recorrer las galerías de la Roma."
                : "Here you’ll find everything from a walk past the art deco façades around Parque México to a breakfast stop before visiting the galleries in Roma Norte."}
            </p>
            <p className="text-balance">
              {es
                ? "Desarrollamos esta guía en colaboración con "
                : "We developed this guide in partnership with "}
              <Partners lang={lang} />.
            </p>
            <Link href={teamPath(lang)}>
              {es ? "Conoce a los autores" : "Meet our writers"} ↗
            </Link>
          </div>
        </section>
        <section className="about-row" id="editorial">
          <h2>{es ? "Cómo elegimos" : "How we choose"}</h2>
          <div>
            <p>
              {es
                ? "Empezamos con una pregunta concreta. Si tienes una hora para recorrer Colima, ¿qué paradas puedes combinar a pie? Si viajas con niños, ¿dónde puedes hacer una pausa? Elegimos cada lugar por lo que aporta a ese plan y explicamos por qué está en la lista."
                : "We start with a practical question. If you have an hour on Colima, which stops can you reach on foot? If you’re out with children, where can you take a break? We choose each place for its part in that particular outing and explain why it’s there."}
            </p>
            <p>
              {es
                ? "Contrastamos direcciones y detalles con las páginas de los establecimientos, instituciones locales y publicaciones especializadas. Cada ficha indica su fuente. Una selección editorial puede incluir lugares que investigamos sin haberlos visitado. Revisa con el lugar los horarios, precios y reservas antes de salir."
                : "We check addresses and details against businesses’ own pages, local institutions and specialist publications. Each directory entry links to a source. A selection may include places we’ve researched without visiting. Check opening hours, prices and reservations directly with the venue."}
            </p>
            <p>
              {es
                ? "Usamos herramientas de inteligencia artificial para investigar, redactar, traducir e ilustrar la guía. Las ilustraciones recrean escenas de barrio y pueden incluir detalles imaginarios. Los pies de foto identifican la fuente y, cuando se conoce, el año de la toma. «Por la zona» señala una escena de la colonia. Puede mostrar una calle, una plaza u otro edificio cercano. Las imágenes de referencia ilustran el tema de una guía. Las fotografías se optimizan para pantalla y los recortes conservan la licencia indicada."
                : "We use AI tools for research, writing, translation and illustration. Our illustrations interpret neighborhood scenes and may include imagined details. Captions link to the source and include the year when known. “In the neighborhood” marks a local street, square or other nearby building. Illustrative photographs show the subject of a guide. We optimize images for screens and publish crops under the license shown."}
            </p>
            <Link href={es ? "/es/guias" : "/lists"}>
              {es ? "Explora las guías" : "Explore the guides"} ↗
            </Link>
          </div>
        </section>
        <section className="about-row">
          <h2>
            {es ? "Negocios y patrocinios" : "Business ties and sponsorships"}
          </h2>
          <div>
            <p>
              {es
                ? "Mónica fundó Curiosa Café. Orlando colabora en la operación y el sitio web del café. Lo incluimos en el directorio y explicamos esta relación en las guías donde aparece."
                : "Mónica founded Curiosa Café. Orlando helps run the café and its website. We include it in our directory and disclose this relationship in guides that feature it."}
            </p>
            <p>
              {es
                ? "Los negocios pueden solicitar una ficha o proponer una noticia. La redacción decide qué incluir. Identificamos las colaboraciones pagadas como contenido patrocinado. Contratar contenido no garantiza una recomendación."
                : "Businesses can request a listing or pitch a story. The editors decide what to include. We label paid collaborations as sponsored content. Commissioning work does not guarantee a recommendation."}
            </p>
            <Link href={businessPath(lang)}>
              {es ? "Información para negocios" : "For local businesses"} ↗
            </Link>
          </div>
        </section>
        <section className="about-row" id="corrections">
          <h2>{es ? "Correcciones" : "Corrections"}</h2>
          <div>
            <p>
              {es
                ? "Si un local cerró, cambió de dirección o hay un error en una historia, mándanos el enlace, el dato que debemos revisar y, si la tienes, una fuente. Revisamos la información y corregimos la página correspondiente."
                : "If a place has closed, moved or we got something wrong in a story, send us the page link, the detail to check and a source if you have one. We review the information and correct the relevant page."}
            </p>
            <Link href="/contact">
              {es ? "Escribe a la redacción" : "Write to the editors"} ↗
            </Link>
          </div>
        </section>
      </div>
      <section className="signup">
        <div>
          <p className="kicker">La Condesa Weekly</p>
          <h2>
            {es ? "Una carta del barrio" : "A letter from the neighborhood"}
          </h2>
          <p>
            {es
              ? "Nuestro boletín en inglés."
              : "Our weekly newsletter in English."}
          </p>
        </div>
        <EmailSignup
          variant="hero"
          lang={lang}
          ctaText={es ? "Suscríbeme" : "Subscribe"}
        />
      </section>
    </main>
  );
}
