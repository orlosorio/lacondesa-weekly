import { PageData } from "@/components/guide/shared";
import { meta } from "@/lib/guide/metadata";

import { StoriesCollectionClient } from "@/components/stories/stories-collection-client";
import { stories } from "@/content/collections";

export const metadata = meta(
  "en",
  "/stories",
  "People of La Condesa",
  "Stories from the neighborhood and an introduction to the writers who cover local life.",
);

export default function StoriesPage() {
  const historias = [...stories].sort((a, b) => Number(b.featured) - Number(a.featured));
  return (
    <>
      <PageData
        path="/stories"
        name="People of La Condesa"
        type="CollectionPage"
      />
      <StoriesCollectionClient historias={historias} />
    </>
  );
}
