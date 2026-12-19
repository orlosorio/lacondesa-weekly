import { meta } from "@/lib/guide/metadata";

export const metadata = meta(
  "en",
  "/contact",
  "Contact the editorial team",
  "Send the editors a correction, ask a question about a Mexico City guide or contact us about a neighborhood business.",
);

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
