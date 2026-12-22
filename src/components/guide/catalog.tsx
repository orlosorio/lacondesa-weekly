"use client";

import {
  memo,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ArrowUpRight, Bookmark, Search, X } from "lucide-react";
import Link from "next/link";
import { track } from "@/lib/analytics";
import { searchTerms } from "@/lib/guide/search";
import type { Lang, Category } from "@/lib/guide/places";

const savedKey = "lacondesa:saved";
function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener("bookmarks", notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener("bookmarks", notify);
  };
}
function savedSnapshot() {
  try {
    return localStorage.getItem(savedKey) ?? "";
  } catch {
    return "";
  }
}
function useSaved() {
  return useSyncExternalStore(subscribe, savedSnapshot, () => "")
    .split(",")
    .filter(Boolean);
}
export function Save({
  slug,
  name,
  lang,
}: {
  slug: string;
  name: string;
  lang: Lang;
}) {
  const saved = useSaved();
  const active = saved.includes(slug);
  const es = lang === "es";
  const [failed, setFailed] = useState(false);
  const label = active
    ? es
      ? "Quitar de guardados"
      : "Remove from saved"
    : es
      ? "Guardar"
      : "Save";
  return (
    <button
      type="button"
      className="save"
      aria-label={label + " " + name}
      title={label}
      aria-pressed={active}
      onClick={() => {
        try {
          const next = active
            ? saved.filter((s) => s !== slug)
            : [...saved, slug];
          localStorage.setItem(savedKey, next.join(","));
          window.dispatchEvent(new Event("bookmarks"));
          setFailed(false);
        } catch {
          setFailed(true);
          return;
        }
        track(active ? "place_unsaved" : "place_saved", { place_slug: slug });
      }}
    >
      <Bookmark size={19} fill={active ? "currentColor" : "none"} />
      {failed && (
        <span role="alert">
          {es
            ? "Activa el almacenamiento local"
            : "Allow local storage to save"}
        </span>
      )}
    </button>
  );
}

export type Row = {
  slug: string;
  name: string;
  address: string;
  area: string;
  category: Category;
  href: string;
  /** Already normalized by Directory before serialization. */
  terms: string;
};
export type Option = { value: string; label: string };

const PlaceRow = memo(function PlaceRow({
  row,
  lang,
  categories,
  areas,
}: {
  row: Row;
  lang: Lang;
  categories: Option[];
  areas: Option[];
}) {
  return (
    <li>
      <Link href={row.href} prefetch={false}>
        <span>
          <small>
            {categories.find((c) => c.value === row.category)?.label} ·{" "}
            {areas.find((a) => a.value === row.area)?.label || row.area}
          </small>
          <strong>
            {row.name} <ArrowUpRight size={17} />
          </strong>
          <span>{row.address}</span>
        </span>
      </Link>
      <Save lang={lang} name={row.name} slug={row.slug} />
    </li>
  );
});

export function Catalog({
  lang,
  rows,
  areas,
  categories,
  fixed,
}: {
  lang: Lang;
  rows: Row[];
  areas: Option[];
  categories: Option[];
  fixed?: string;
}) {
  const es = lang === "es";
  const saved = useSaved();
  // Keep the controls and results together even during overlapping router transitions.
  const [search, setSearch] = useState("");
  useEffect(() => {
    const restore = () => setSearch(window.location.search);
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  const params = new URLSearchParams(search);
  function change(updates: Record<string, string>) {
    const url = new URL(window.location.href);
    url.search = search;
    for (const [key, value] of Object.entries(updates)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    setSearch(url.search);
    window.history.replaceState(null, "", url);
  }
  const q = params.get("q") || "";
  const area = fixed || params.get("neighborhood") || "";
  const category = params.get("category") || "";
  const savedOnly = params.get("saved") === "1";
  const terms = searchTerms(q);
  const matches = rows.filter(
    (r) =>
      (!area || r.area === area) &&
      (!category || category === r.category) &&
      (!savedOnly || saved.includes(r.slug)) &&
      terms.every((t) => r.terms.includes(t)),
  );
  const resultCount = matches.length;
  const query = terms.join(" ");
  // A filter or bookmark can change the count without starting another search.
  const reportSearch = useEffectEvent(() => {
    track("directory_search", { result_count: resultCount });
  });
  useEffect(() => {
    if (!query) return;
    const timer = window.setTimeout(() => reportSearch(), 450);
    return () => window.clearTimeout(timer);
  }, [query]);

  const previousFilters = useRef({ category: "", area: "", saved: false });
  useEffect(() => {
    const filters = { category, area: fixed ? "" : area, saved: savedOnly };
    for (const filter of ["category", "area", "saved"] as const) {
      if (filters[filter] !== previousFilters.current[filter]) {
        track("directory_filtered", {
          filter_type: filter,
          result_count: resultCount,
        });
      }
    }
    previousFilters.current = filters;
  }, [category, area, fixed, savedOnly, resultCount]);

  const reset = () =>
    change({ q: "", category: "", neighborhood: "", saved: "" });
  const label = es
    ? "Buscar lugar, calle o tipo"
    : "Search name, street or type";
  return (
    <section className="catalog">
      <div className="controls">
        <label className="query">
          <Search size={18} />
          <input
            aria-label={label}
            value={q}
            placeholder={label}
            type="search"
            onChange={(e) => change({ q: e.target.value })}
          />
        </label>
        {!fixed && (
          <select
            aria-label={es ? "Colonia" : "Neighborhood"}
            value={area}
            onChange={(e) => change({ neighborhood: e.target.value })}
          >
            <option value="">
              {es ? "Todas las zonas" : "All neighborhoods"}
            </option>
            {areas.map((a) => (
              <option key={a.value} value={a.value}>
                {a.label}
              </option>
            ))}
          </select>
        )}
        <select
          aria-label={es ? "Categoría" : "Category"}
          value={category}
          onChange={(e) => change({ category: e.target.value })}
        >
          <option value="">
            {es ? "Todas las categorías" : "All categories"}
          </option>
          {categories
            .filter((c) => rows.some((r) => r.category === c.value))
            .map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
        </select>
        <button
          className="filter-chip"
          aria-pressed={savedOnly}
          onClick={() => change({ saved: savedOnly ? "" : "1" })}
        >
          <Bookmark size={16} />
          {es ? "Guardados" : "Saved"}
        </button>
      </div>
      <div className="result-count">
        <span aria-live="polite">
          {matches.length}{" "}
          {es
            ? matches.length === 1
              ? "lugar"
              : "lugares"
            : matches.length === 1
              ? "place"
              : "places"}
        </span>
        {(q || category || savedOnly || (!fixed && area)) && (
          <button onClick={reset}>
            <X size={15} />
            {es ? "Quitar filtros" : "Clear filters"}
          </button>
        )}
      </div>
      {matches.length === 0 && (
        <p className="empty">
          {savedOnly && !saved.length
            ? es
              ? "Usa el marcador de una ficha para guardar lugares en este dispositivo."
              : "Tap the bookmark on a place to save it on this device."
            : es
              ? "No encontramos lugares. Prueba otra colonia o categoría."
              : "No places found. Try another neighborhood or category."}
        </p>
      )}
      <ul className="places">
        {matches.map((row) => (
          <PlaceRow
            key={row.href}
            row={row}
            lang={lang}
            categories={categories}
            areas={areas}
          />
        ))}
      </ul>
    </section>
  );
}
