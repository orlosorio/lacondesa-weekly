import type { Metadata } from "next";
import {
  Libre_Caslon_Text,
  IBM_Plex_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import { paths } from "@/lib/guide/paths";
import type { Viewport } from "next";
import "./globals.css";
import "./home-editorial.css";
import "./public-editorial.css";
import { Navigation } from "@/components/nav";
import { Footer } from "@/components/footer";

const caslon = Libre_Caslon_Text({
  variable: "--font-caslon",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: "400",
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lacondesa.mx"),
  title: { default: "La Condesa", template: "%s | La Condesa" },
  description:
    "A bilingual neighborhood guide to Condesa, Roma and Reforma in Mexico City.",
  applicationName: "La Condesa",
  publisher: "La Condesa",
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        type: "image/x-icon",
        sizes: "16x16 32x32 48x48 64x64 96x96 128x128 256x256",
      },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },

  appleWebApp: { capable: true, title: "La Condesa" },
  robots: { "max-image-preview": "large" },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};
export const viewport: Viewport = {
  themeColor: "#113e33",
  colorScheme: "light",
};
export function SiteLayout({
  children,
  lang,
}: {
  children: React.ReactNode;
  lang: "es-MX" | "en";
}) {
  // The navigation only needs routes originating in this layout's language.
  const translations = Object.fromEntries(
    paths.map(({ en, es }) => (lang === "en" ? [en, es] : [es, en])),
  );
  // Both submission pages are intentionally excluded from the sitemap.
  if (lang === "en") translations["/submit"] = "/nueva-apertura";
  else translations["/nueva-apertura"] = "/submit";
  return (
    <html lang={lang}>
      <body
        className={`${caslon.variable} ${plexSans.variable} ${plexMono.variable} font-sans antialiased`}
      >
        <Navigation translations={translations} />
        <div id="home-content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
