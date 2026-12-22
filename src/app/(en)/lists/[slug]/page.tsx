import { notFound } from "next/navigation";
import { GuidePage } from "@/components/guide/details";
import { guides } from "@/lib/guide/guides";
import { guideMeta } from "@/lib/guide/metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug.en }));
}

async function resolveGuide({ params }: Props) {
  const { slug } = await params;
  return guides.find((guide) => guide.slug.en === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return guideMeta(await resolveGuide(props), "en");
}

export default async function Guide(props: Props) {
  return <GuidePage g={await resolveGuide(props)} lang="en" />;
}
