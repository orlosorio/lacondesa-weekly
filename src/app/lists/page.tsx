import ListIndex from "@/components/guide/list-index";
import { listMeta } from "@/lib/guide/metadata";

export const revalidate = 300;
export const metadata = listMeta("en");
export default function ListsPage() {
  return <ListIndex lang="en" />;
}
