"use client";

import { useSyncExternalStore, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  Search,
  X,
  type LucideIcon,
  Trees,
  Coffee,
  Utensils,
  Croissant,
  Martini,
  Landmark,
  Library,
  ShoppingBasket,
  Scissors,
  Building2,
  Sandwich,
} from "lucide-react";
import Link from "next/link";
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
        }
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

const icons: Record<Category, LucideIcon> = {
  cafes: Coffee,
  food: Utensils,
  bakery: Croissant,
  tacos: Sandwich,
  parks: Trees,
  bars: Martini,
  art: Landmark,
  landmarks: Building2,
  books: Library,
  shops: ShoppingBasket,
  services: Scissors,
};
export type Row = {
  slug: string;
  name: string;
  address: string;
  area: string;
  category: Category;
  href: string;
  terms: string;
};
export type Option = { value: string; label: string };

function normalize(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
function subscribeLocation(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener("filterchange", notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener("filterchange", notify);
  };
}
function change(updates: Record<string, string>) {
  const url = new URL(location.href);
  for (const [key, value] of Object.entries(updates)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event("filterchange"));
}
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
  const search = useSyncExternalStore(
    subscribeLocation,
    () => location.search,
    () => "",
  );
  const params = new URLSearchParams(search);
  const q = params.get("q") || "";
  const area = fixed || params.get("neighborhood") || "";
  const category = params.get("category") || "";
  const savedOnly = params.get("saved") === "1";
  const terms = normalize(q)
    .split(/\s+/)
    .filter((s) => !["la", "en", "de", "in", "the", "and", "y"].includes(s));
  const matches = rows.filter(
    (r) =>
      (!area || r.area === area) &&
      (!category || category === r.category) &&
      (!savedOnly || saved.includes(r.slug)) &&
      terms.every((t) => normalize(r.terms).includes(t)),
  );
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
        {matches.map((r) => {
          const Icon = icons[r.category];
          return (
            <li key={r.href}>
              <Link href={r.href} prefetch={false}>
                <span className={"pictogram " + r.category}>
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <span>
                  <small>
                    {categories.find((c) => c.value === r.category)?.label} ·{" "}
                    {areas.find((a) => a.value === r.area)?.label || r.area}
                  </small>
                  <strong>
                    {r.name} <ArrowUpRight size={17} />
                  </strong>
                  <span>{r.address}</span>
                </span>
              </Link>
              <Save lang={lang} name={r.name} slug={r.slug} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
