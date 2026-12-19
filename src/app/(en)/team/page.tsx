import { Team } from "@/components/guide/team";
import { teamMeta } from "@/lib/guide/metadata";
export const metadata = teamMeta("en");
export const revalidate = 60;
export default function TeamPage() {
  return <Team lang="en" />;
}
