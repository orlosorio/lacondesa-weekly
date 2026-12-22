import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Bookmark, Menu, Search, X } from "lucide-react";

export function Brand({ href }: { href: string }) {
  return (
    <Link prefetch={false} href={href} className="brand">
      <Image
        alt="La Condesa"
        width={455}
        height={66}
        src="/brand.svg"
        unoptimized
        loading="eager"
      />
      <span lang="es">Ciudad de México</span>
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
  const es =
    pathname === "/nueva-apertura" ||
    pathname === "/es" ||
    pathname.startsWith("/es/") ||
    pathname.startsWith("/historias");
  const home = es ? "/es" : "/";
  const menu = useRef<HTMLDetailsElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const directory = es ? "/es/lugares" : "/spots";
  const lists = es ? "/es/guias" : "/lists";
  const links = [
    [lists, es ? "Guías" : "Guides"],
    [directory, es ? "Directorio" : "Directory"],
    ["/blog", es ? "Revista" : "Journal"],
  ];
  const navigation = links.map(([href, label]) => (
    <Link
      prefetch={false}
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
  const extras = (
    <>
      <Link
        prefetch={false}
        className="newsletter-nav"
        href={home + "#newsletter"}
      >
        {es ? "Boletín" : "Newsletter"}
      </Link>
      <Link
        prefetch={false}
        href={es ? "/es/negocios" : "/business"}
        aria-current={
          pathname === (es ? "/es/negocios" : "/business") ? "page" : undefined
        }
      >
        {es ? "Negocios" : "Business"}
      </Link>
    </>
  );
  const language = (
    <Link
      prefetch={false}
      className="language"
      href={translations[pathname] ?? (es ? "/" : "/es")}
      hrefLang={es ? "en" : "es"}
      aria-label={es ? "Read in English" : "Leer en español"}
    >
      {es ? "EN" : "ES"}
    </Link>
  );
  const label = es ? "Buscar en el directorio" : "Search the directory";
  return (
    <header className="he-header" lang={es ? "es" : "en"}>
      <a href="#home-content" className="he-skip-link">
        {es ? "Saltar al contenido" : "Skip to content"}
      </a>
      <div className="mast shell">
        <nav className="desktop-nav" aria-label={es ? "Principal" : "Main"}>
          {navigation}
        </nav>
        <div className="mobile-only">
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
              <Menu size={21} />
              <X size={21} />
            </summary>
            <nav
              aria-label={es ? "Navegación móvil" : "Mobile"}
              onClick={() => {
                if (menu.current) menu.current.open = false;
              }}
            >
              {navigation}
              <Link prefetch={false} href={home + "#barrios"}>
                {es ? "Colonias" : "Neighborhoods"}
              </Link>
              {extras}
              <Link prefetch={false} href={es ? "/es/equipo" : "/team"}>
                {es ? "Equipo" : "Team"}
              </Link>
              <Link prefetch={false} href={es ? "/es/nosotros" : "/about"}>
                {es ? "Nosotros" : "About"}
              </Link>
            </nav>
          </details>
          {language}
        </div>
        <Brand href={home} />
        <div className="utilities">
          <div className="desktop-nav">
            {extras}
            {language}
          </div>
          <a
            href={directory + "?saved=1"}
            className="saved"
            aria-label={es ? "Lugares guardados" : "Saved places"}
          >
            <Bookmark size={20} strokeWidth={1.6} />
          </a>
          <button
            type="button"
            className="search-toggle"
            aria-label={label}
            aria-haspopup="dialog"
            onClick={() => {
              if (menu.current) menu.current.open = false;
              dialog.current?.showModal();
              dialog.current?.querySelector("input")?.focus();
            }}
          >
            <Search size={21} strokeWidth={1.65} />
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        className="search-panel"
        aria-label={label}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <div className="search-top">
            <p className="kicker">{label}</p>
            <button
              aria-label={es ? "Cerrar" : "Close"}
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <form action={directory} role="search">
            <input
              name="q"
              placeholder={
                es ? "Lugar, calle o colonia" : "Place, street or neighborhood"
              }
              aria-label={label}
              type="search"
            />
            <button type="submit" aria-label={es ? "Buscar" : "Search"}>
              <ArrowRight size={26} />
            </button>
          </form>
          <nav aria-label={es ? "Categorías" : "Categories"}>
            {[
              ["cafes", es ? "Cafeterías" : "Cafés"],
              ["food", es ? "Restaurantes" : "Restaurants"],
              ["parks", es ? "Parques" : "Parks"],
              ["bars", es ? "Bares" : "Bars"],
              ["art", es ? "Arte y museos" : "Art & museums"],
            ].map(([slug, title]) => (
              <a key={slug} href={directory + "?category=" + slug}>
                {title}
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
