import { Team, EditorPage } from "@/components/guide/team";
import About from "@/components/guide/about";
import { editorFor } from "@/lib/guide/editors";
import BusinessPage from "@/components/guide/business";
import { notFound } from "next/navigation";
import GuideHome from "@/components/guide/home";
import Directory from "@/components/guide/directory";
import ListIndex from "@/components/guide/list-index";
import { PlacePage, GuidePage } from "@/components/guide/details";
import { paths } from "@/lib/guide/paths";
import { areaKeys, allPlaces } from "@/lib/guide/places";
import { guides } from "@/lib/guide/guides";
import {
  businessMeta,
  homeMeta,
  aboutMeta,
  teamMeta,
  editorMeta,
  guideMeta,
  placeMeta,
  listMeta,
  directoryMeta,
} from "@/lib/guide/metadata";

export const revalidate = 300;
type Props = { params: Promise<{ path?: string[] }> };
export function generateStaticParams() {
  return paths.map(({ es }) => ({ path: es.split("/").slice(2) }));
}

async function resolvePage({ params }: Props) {
  const { path = [] } = await params;
  const [root, slug, id] = path;
  if (!root) return { meta: homeMeta("es"), content: <GuideHome lang="es" /> };
  if (root === "nosotros" && path.length === 1)
    return { meta: aboutMeta("es"), content: <About lang="es" /> };
  if (root === "equipo") {
    if (!slug) return { meta: teamMeta("es"), content: <Team lang="es" /> };
    const editor = editorFor(slug);
    if (editor && path.length === 2)
      return {
        meta: editorMeta(editor, "es"),
        content: <EditorPage lang="es" editor={editor} />,
      };
  }
  if (root === "negocios" && path.length === 1)
    return { meta: businessMeta("es"), content: <BusinessPage lang="es" /> };
  if (root === "guias") {
    if (!slug)
      return { meta: listMeta("es"), content: <ListIndex lang="es" /> };
    const guide = guides.find((g) => g.slug.es === slug);
    if (guide && path.length === 2)
      return {
        meta: guideMeta(guide, "es"),
        content: <GuidePage g={guide} lang="es" />,
      };
  }
  if (root === "lugares") {
    if (!slug)
      return { meta: directoryMeta("es"), content: <Directory lang="es" /> };
    const area = areaKeys.find((a) => a === slug);
    if (area && path.length === 2)
      return {
        meta: directoryMeta("es", area),
        content: <Directory area={area} lang="es" />,
      };
    const p = allPlaces.find((p) => p.area === area && p.slug === id);
    if (p && path.length === 3)
      return {
        meta: placeMeta(p, "es"),
        content: <PlacePage p={p} lang="es" />,
      };
  }
  notFound();
}
export async function generateMetadata(props: Props) {
  return (await resolvePage(props)).meta;
}
export default async function SpanishPage(props: Props) {
  return (await resolvePage(props)).content;
}
