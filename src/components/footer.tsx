"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MapPin } from "lucide-react";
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
      <picture className="footer-scene">
        <source
          media="(max-width: 640px)"
          srcSet="/images/pie/parque-800.webp 800w, /images/pie/parque-1300.webp 1300w"
          sizes="100vw"
          width={1300}
          height={1040}
        />
        <source
          srcSet="/images/pie/condesa-1368.webp 1368w, /images/pie/condesa-2172.webp 2172w"
          sizes="100vw"
        />
        <Image
          src="/images/pie/condesa-2172.webp"
          width={2172}
          height={724}
          loading="lazy"
          unoptimized
          alt={
            es
              ? "Ilustración del Foro Lindbergh en el Parque México. Una patinadora cruza la explanada frente a las cinco columnas blancas, entre pérgolas de bugambilias."
              : "Illustration of Foro Lindbergh in Parque México. A roller skater crosses the plaza in front of five white columns, framed by bougainvillea-covered pergolas."
          }
        />
      </picture>
      <div className="shell footer-links">
        <div>
          <Brand href={es ? "/es" : "/"} />
          <Link
            className="footer-location"
            href={
              es
                ? "/es/lugares/hipodromo/parque-mexico"
                : "/spots/hipodromo/parque-mexico"
            }
            prefetch={false}
          >
            <MapPin size={15} aria-hidden />
            Foro Lindbergh · Parque México
            <ArrowUpRight size={15} aria-hidden />
          </Link>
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
