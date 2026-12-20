import { PageData } from "@/components/guide/shared";
import { meta } from "@/lib/guide/metadata";

import { StoriesCollectionClient } from "@/components/stories/stories-collection-client";
import { client } from "@/sanity/client";
import { allHistoriasQuery } from "@/sanity/queries";
import type { HistoriaListItem } from "@/types/historia";

export const metadata = meta(
  "en",
  "/stories",
  "People of La Condesa",
  "Stories from the neighborhood and an introduction to the writers who cover local life.",
);

export const revalidate = 3600;

export default async function StoriesPage() {
  const historias = await client.fetch<HistoriaListItem[]>(allHistoriasQuery);
  return (
    <>
      <PageData
        path="/stories"
        name="People of La Condesa"
        type="CollectionPage"
      />
      <StoriesCollectionClient historias={historias ?? []} />
    </>
  );
}
