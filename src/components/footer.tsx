"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brand } from "./home-navigation";
import { CookieBanner } from "./cookie-banner";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/studio")) return null;
  const es = pathname === "/es" || pathname.startsWith("/es/");
  const links = [
    [es ? "/es/lugares" : "/spots", es ? "Directorio" : "Directory"],
    [es ? "/es/guias" : "/lists", es ? "Guías" : "Guides"],
    ["/blog", es ? "Revista" : "Journal"],
    ["/stories", es ? "Entrevistas" : "People"],
    ["/about", es ? "Nosotros" : "About"],
    ["/team", es ? "Equipo" : "Team"],
    [
      es ? "/nueva-apertura" : "/submit",
      es ? "Sugerir lugar" : "Suggest a place",
    ],
    ["/contact", es ? "Contacto" : "Contact"],
    ["/subscribe", es ? "Boletín" : "Newsletter"],
    ["/terms", es ? "Términos" : "Terms"],
    ["https://instagram.com/lacondesaweekly", "Instagram"],
  ];
  return (
    <footer className="site-foot" lang={es ? "es" : "en"}>
      <div className="shell">
        <div>
          <Brand href={es ? "/es" : "/"} />
          <p>
            {es
              ? "Hecho en la Condesa, CDMX."
              : "Made in La Condesa, Mexico City."}
          </p>
        </div>
        <nav aria-label={es ? "Pie de página" : "Footer"}>
          {links.map(([href, label]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <CookieBanner es={es} />
    </footer>
  );
}
