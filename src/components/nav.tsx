"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { HomeNavigation } from "@/components/home-navigation";

export function Navigation({
  translations,
}: {
  translations: Record<string, string>;
}) {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang =
      pathname === "/es" ||
      pathname.startsWith("/es/") ||
      pathname.startsWith("/historias")
        ? "es"
        : "en";
  }, [pathname]);
  if (pathname.startsWith("/studio")) return null;
  return (
    <HomeNavigation
      key={pathname}
      pathname={pathname}
      translations={translations}
    />
  );
}
