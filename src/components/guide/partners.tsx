import type { Lang } from "@/lib/guide/places";

export function Partners({ lang }: { lang: Lang }) {
  return (
    <>
      <a href="https://everlocal.ai/">EverLocal.ai</a>
      {lang === "es" ? " y " : " and "}
      <a className="whitespace-nowrap" href="https://www.m8l.com/">
        Meaningful (M8L.com)
      </a>
    </>
  );
}
