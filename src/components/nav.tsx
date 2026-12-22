"use client";

import { usePathname } from "next/navigation";
import { HomeNavigation } from "@/components/home-navigation";

export function Navigation({
  translations,
}: {
  translations: Record<string, string>;
}) {
  const pathname = usePathname();
  return (
    <HomeNavigation
      key={pathname}
      pathname={pathname}
      translations={translations}
    />
  );
}
