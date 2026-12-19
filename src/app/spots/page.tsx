import Directory from "@/components/guide/directory";
import { directoryMeta } from "@/lib/guide/metadata";

export const revalidate = 120;
export const metadata = directoryMeta("en");
export default function SpotsPage() {
  return <Directory lang="en" />;
}
