import { urlFor } from "@/sanity/image";
import { artPath } from "./guide/art";

// Keep the same cover on the article, in the journal, and on writer profiles.
// A new story can still supply its own photograph through Sanity.
const covers = new Map([
  ["new-natural-wine-bar-tamaulipas", "wine"],
  ["weekend-market-parque-mexico", "flowers"],
  ["hidden-japanese-cafe-roma-norte", "pour"],
  ["art-opening-galeria-condesa", "doors"],
  ["best-tacos-al-pastor-condesa", "tacos"],
  ["live-jazz-condesa-guide", "bar"],
  ["best-coffee-shops-condesa-roma-cdmx", "cafeteria"],
  ["best-healthy-breakfast-spots-condesa-2026", "brunch"],
  ["best-healthy-places-to-eat-mexico-city-2026", "salad"],
  ["best-smoothies-la-condesa-mexico-city-2026-guide", "smoothies"],
]);

export function getBlogPostImageUrl(
  slug: string,
  image?: unknown,
  width = 1200,
): string {
  const cover = covers.get(slug);
  if (cover) return artPath(cover);
  if (image && typeof image === "object") {
    return urlFor(image).width(width).quality(80).url();
  }
  if (image && typeof image === "string") return image;
  return artPath("news");
}
