import { IndexData } from "@/components/guide/shared";
import { meta } from "@/lib/guide/metadata";

import { HistoriasCollection } from "@/components/historias/historias-collection";
import { HISTORIAS } from "@/lib/historias-data";

export const metadata = meta(
  "es",
  "/historias",
  "Historias de La Condesa",
  "Un recorrido por la vida de la colonia a través de historias de vecinos, espacios culturales y negocios.",
);

export default function HistoriasPage() {
  return (
    <>
      <IndexData
        path="/historias"
        name="Historias de La Condesa"
        lang="es"
        collection
        items={HISTORIAS.map((h) => ({
          name: h.name,
          href: "/historias/" + h.slug,
        }))}
      />
      <HistoriasCollection profiles={HISTORIAS} />
    </>
  );
}
