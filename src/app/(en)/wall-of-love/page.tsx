import { PageData } from "@/components/guide/shared";
import { meta } from "@/lib/guide/metadata";

import { WallOfLoveClient } from "./wall-of-love-client";

export const metadata = meta(
  "en",
  "/wall-of-love",
  "Wall of Love",
  "Vote for a favorite neighborhood restaurant or nominate a place in La Condesa.",
);

export default function WallOfLovePage() {
  return (
    <>
      <PageData
        path="/wall-of-love"
        name="Wall of Love"
        type="CollectionPage"
      />
      <WallOfLoveClient />
    </>
  );
}
