import { redirect } from "next/navigation";
import { isEmailConfigured } from "@/lib/email";
import type { Metadata } from "next";
import { defaultMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Cuéntanos de una apertura — La Condesa",
  description:
    "Comparte una apertura en la Condesa para que el equipo editorial la considere para la guía.",
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Cuéntanos de una apertura — La Condesa",
    description:
      "Comparte una apertura en la Condesa para que el equipo editorial la considere para la guía.",
    url: "https://lacondesa.mx/nueva-apertura",
  },
  twitter: {
    ...defaultMetadata.twitter,
    title: "Cuéntanos de una apertura — La Condesa",
    description:
      "Comparte una apertura en la Condesa para que el equipo editorial la considere para la guía.",
  },
  alternates: {
    canonical: "https://lacondesa.mx/nueva-apertura",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function SubmitOpeningLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isEmailConfigured()) redirect("/es/negocios#news");
  return children;
}
