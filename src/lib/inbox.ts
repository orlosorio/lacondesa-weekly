import "server-only";
import { getSanityWriteClient } from "@/sanity/write-client";

type Contact = {
  name: string;
  email: string;
  message: string;
};

type Inquiry = Contact &
  (
    | {
        kind: "listing" | "content" | "news";
        business: string;
        area: string;
        profile: string;
        language: "es" | "en";
      }
    | { kind: "contact"; subject: string; newsletter: boolean; language: "en" }
  );

export async function receiveInquiry(inquiry: Inquiry) {
  // A root ID would expose the submission in this public dataset.
  // Generate a private subpath on the server and never return the record.
  const record = {
    ...inquiry,
    _id: "inbox." + crypto.randomUUID(),
    _type: "businessInquiry",
    receivedAt: new Date().toISOString(),
    status: "new",
  };
  await getSanityWriteClient().create<typeof record>(record, {
    returnDocuments: false,
  });
}
