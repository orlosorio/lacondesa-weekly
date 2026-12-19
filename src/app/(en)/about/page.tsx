import About from "@/components/guide/about";
import { aboutMeta } from "@/lib/guide/metadata";
export const metadata = aboutMeta("en");
export default function AboutPage() {
  return <About lang="en" />;
}
