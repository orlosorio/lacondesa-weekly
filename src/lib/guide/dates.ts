import type { Lang } from "./places";

// Sanity timestamps describe instants. Local publication dates describe calendar
// days and must stay on that day, even when builds run in a different timezone.
const dayOnly = /^\d{4}-\d{2}-\d{2}$/;
const mexicoDay = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "America/Mexico_City",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
function iso(value?: string | null) {
  if (!value) return;
  if (dayOnly.test(value)) return value;
  // Legacy journal entries store dates such as "March 14, 2026".
  if (/^[A-Za-z]+ \d{1,2}, \d{4}$/.test(value)) {
    return new Date(value + " UTC").toISOString().slice(0, 10);
  }
  return Number.isFinite(Date.parse(value)) ? value : undefined;
}

export function articleDates(
  published?: string | null,
  updated?: string | null,
) {
  const datePublished = iso(published);
  const timestamp = iso(updated);
  // Match the precision of the publication date. The CMS may have saved
  // a scheduled post on the preceding evening in Mexico City.
  const modified =
    timestamp &&
    datePublished &&
    dayOnly.test(datePublished) &&
    !dayOnly.test(timestamp)
      ? mexicoDay.format(new Date(timestamp))
      : timestamp;
  const dateModified =
    !modified ||
    (datePublished && Date.parse(modified) < Date.parse(datePublished))
      ? datePublished
      : modified;
  return { datePublished, dateModified };
}

export function displayDate(value: string, lang: Lang, compact = false) {
  return new Intl.DateTimeFormat(lang === "es" ? "es-MX" : "en-US", {
    day: "numeric",
    month: compact ? "short" : "long",
    year: "numeric",
    timeZone: dayOnly.test(value) ? "UTC" : "America/Mexico_City",
  }).format(new Date(value));
}
