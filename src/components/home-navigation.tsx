import Link from "next/link";
import { useRef } from "react";
import { Bookmark, Menu, X } from "lucide-react";

export function Brand({ href }: { href: string }) {
  return (
    <Link href={href} className="brand">
      <span aria-hidden="true" className="flower" />
      La Condesa
    </Link>
  );
}

export function HomeNavigation({
  pathname,
  translations,
}: {
  pathname: string;
  translations: Record<string, string>;
}) {
  const es = pathname === "/es" || pathname.startsWith("/es/");
  const home = es ? "/es" : "/";
  const menu = useRef<HTMLDetailsElement>(null);
  const directory = es ? "/es/lugares" : "/spots";
  const links = [
    [directory, es ? "Directorio" : "Directory"],
    [home + "#barrios", es ? "Colonias" : "Neighborhoods"],
    [es ? "/es/guias" : "/lists", es ? "Guías" : "Guides"],
    ["/blog", es ? "Revista" : "Journal"],
    ["/about", es ? "Nosotros" : "About"],
  ];
  const navigation = links.map(([href, label]) => (
    <Link
      key={href}
      href={href}
      aria-current={
        pathname === href || pathname.startsWith(href + "/")
          ? "page"
          : undefined
      }
    >
      {label}
    </Link>
  ));
  const other = translations[pathname] ?? (es ? "/" : "/es");
  return (
    <header lang={es ? "es" : "en"} className="he-header">
      <a href="#home-content" className="he-skip-link">
        {es ? "Saltar al contenido" : "Skip to content"}
      </a>
      <div className="shell mast">
        <Brand href={home} />
        <nav className="desktop-nav" aria-label={es ? "Principal" : "Main"}>
          {navigation}
        </nav>
        <div className="utilities">
          <Link
            className="language"
            href={other}
            hrefLang={es ? "en" : "es"}
            aria-label={es ? "Read in English" : "Leer en español"}
          >
            {es ? "EN" : "ES"}
          </Link>
          <a
            href={directory + "?saved=1"}
            className="saved"
            aria-label={es ? "Lugares guardados" : "Saved places"}
          >
            <Bookmark size={20} />
          </a>
          <Link className="pill news-link" href={home + "#newsletter"}>
            {es ? "Boletín" : "Newsletter"}
          </Link>
          <details
            ref={menu}
            className="mobile-menu"
            onKeyDown={(e) => {
              if (e.key === "Escape" && menu.current) {
                menu.current.open = false;
                menu.current.querySelector("summary")?.focus();
              }
            }}
          >
            <summary aria-label={es ? "Menú" : "Menu"}>
              <Menu />
              <X />
            </summary>
            <nav
              aria-label={es ? "Navegación móvil" : "Mobile"}
              onClick={() => {
                if (menu.current) menu.current.open = false;
              }}
            >
              {navigation}
              <Link href={home + "#newsletter"}>
                {es ? "Boletín" : "Newsletter"}
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
