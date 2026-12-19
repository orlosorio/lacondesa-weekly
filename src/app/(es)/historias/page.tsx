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
  return <HistoriasCollection profiles={HISTORIAS} />;
}
