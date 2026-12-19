import BusinessPage from "@/components/guide/business";
import { businessMeta } from "@/lib/guide/metadata";

export const metadata = businessMeta("en");

export default function Page() {
  return <BusinessPage lang="en" />;
}
