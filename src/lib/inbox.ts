import "server-only";
import { sendEmail } from "./email";

type Inquiry = {
  name: string;
  email: string;
  message: string;
  language: "es" | "en";
} & (
  | {
      kind: "listing" | "content" | "news";
      business: string;
      area: string;
      profile: string;
    }
  | { kind: "contact"; subject: string; newsletter: boolean }
);

const subjects = {
  listing: "Business listing",
  content: "Content inquiry",
  news: "Neighborhood news",
  contact: "Contact message",
};

export function receiveInquiry(request: Request, inquiry: Inquiry) {
  // Keep names and free text out of headers, even when the client supplies them.
  const details =
    inquiry.kind === "contact"
      ? [
          `Subject: ${inquiry.subject}`,
          `Interested in newsletter: ${inquiry.newsletter ? "Yes" : "No"}`,
        ]
      : [
          `Business: ${inquiry.business}`,
          `Neighborhood: ${inquiry.area}`,
          ...(inquiry.profile
            ? [`Website or Instagram: ${inquiry.profile}`]
            : []),
        ];
  return sendEmail(request, "inquiry", {
    subject: `La Condesa — ${subjects[inquiry.kind]}`,
    replyTo: inquiry.email,
    text: [
      ...details,
      `Language: ${inquiry.language}`,
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      "",
      inquiry.message,
    ].join("\n"),
  });
}
