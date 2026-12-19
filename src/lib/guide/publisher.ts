import { origin } from "./paths";
import { editors, authorPath } from "./editors";

export const publisher = {
  "@type": "Organization",
  "@id": origin + "/#organization",
  name: "La Condesa",
  url: origin + "/",
  logo: {
    "@type": "ImageObject",
    url: origin + "/icon-512.png",
    width: 512,
    height: 512,
  },
};
export const publication = {
  ...publisher,
  description:
    "Bilingual neighborhood guides to Condesa, Roma and Reforma in Mexico City.",
  publishingPrinciples: origin + "/about#editorial",
  correctionsPolicy: origin + "/about#corrections",
  contactPoint: {
    "@type": "ContactPoint",
    url: origin + "/contact",
    contactType: "Editorial",
    availableLanguage: ["English", "Spanish"],
  },
  member: editors.map((e) => ({
    "@type": "Person",
    "@id": origin + authorPath(e.slug, "en") + "#person",
    name: e.name,
    url: origin + authorPath(e.slug, "en"),
    sameAs: e.sameAs,
  })),
};
