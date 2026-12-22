import type { MetadataRoute } from "next";
import { origin } from "@/lib/guide/paths";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/status"],
    },
    sitemap: origin + "/sitemap.xml",
  };
}
