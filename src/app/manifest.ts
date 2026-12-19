import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "La Condesa · Ciudad de México",
    short_name: "La Condesa",
    description:
      "Guías locales de la Condesa, la Roma y Reforma en español e inglés.",
    lang: "es-MX",
    id: "/",
    scope: "/",
    start_url: "/",
    display: "standalone",
    theme_color: "#113e33",
    background_color: "#fbf8ee",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
