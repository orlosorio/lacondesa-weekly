import { displayDate } from "@/lib/guide/dates";
import type { Lang } from "@/lib/guide/places";

export function Updated({
  date,
  lang,
  compact = false,
}: {
  date?: string;
  lang: Lang;
  compact?: boolean;
}) {
  if (!date) return null;
  return (
    <time className="updated" dateTime={date}>
      {lang === "es" ? "Actualizada el " : "Updated "}
      {displayDate(date, lang, compact)}
    </time>
  );
}
