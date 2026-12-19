import { notFound } from "next/navigation";
import Directory from "@/components/guide/directory";
import { areaKeys } from "@/lib/guide/places";
import { directoryMeta } from "@/lib/guide/metadata";

export const revalidate = 120;
type Props = { params: Promise<{ neighborhood: string }> };
export const generateStaticParams = () =>
  areaKeys.map((neighborhood) => ({ neighborhood }));
async function getArea({ params }: Props) {
  const { neighborhood } = await params;
  return areaKeys.find((a) => a === neighborhood) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return directoryMeta("en", await getArea(props));
}
export default async function AreaPage(props: Props) {
  return <Directory lang="en" area={await getArea(props)} />;
}
