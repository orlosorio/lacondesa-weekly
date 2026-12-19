import GuideHome from "@/components/guide/home";
import { homeMeta } from "@/lib/guide/metadata";

export const revalidate = 300;
export const metadata = homeMeta("en");
export default function HomePage() {
  return <GuideHome lang="en" />;
}
