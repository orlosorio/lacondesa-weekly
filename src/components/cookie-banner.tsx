"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  analyticsAllowed,
  disableAnalytics,
  recordLink,
  recordPage,
} from "@/lib/analytics";
import { Analytics } from "@vercel/analytics/react";

const subscribe = (notify: () => void) => {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
};

export function CookieBanner({ es }: { es: boolean }) {
  const pathname = usePathname();
  const enabled = useSyncExternalStore(
    subscribe,
    analyticsAllowed,
    () => undefined,
  );
  useEffect(() => {
    if (enabled === false) disableAnalytics();
    if (!enabled) return;
    recordPage();
    document.addEventListener("click", recordLink, true);
    return () => document.removeEventListener("click", recordLink, true);
  }, [enabled, pathname]);
  const [failed, setFailed] = useState(false);
  function toggle() {
    try {
      localStorage.setItem("cookie-consent", enabled ? "declined" : "accepted");
      if (enabled) disableAnalytics();
      // A fresh document also unloads an already injected analytics script.
      window.location.reload();
    } catch {
      setFailed(true);
    }
  }
  return (
    <div className="cookie">
      {enabled && (
        <Analytics
          beforeSend={(event) => {
            if (!analyticsAllowed()) return null;
            const url = new URL(event.url, location.origin);
            return { ...event, url: url.origin + url.pathname };
          }}
        />
      )}
      <a href="/privacy">{es ? "Privacidad" : "Privacy"}</a>
      {enabled !== undefined && (
        <button aria-pressed={enabled} onClick={toggle}>
          {es ? "Analítica de visitas" : "Visitor analytics"} ·{" "}
          {enabled ? (es ? "Activada" : "On") : es ? "Desactivada" : "Off"}
        </button>
      )}
      {failed && (
        <span role="alert">
          {es
            ? "No se pudo guardar tu preferencia."
            : "Your browser could not save this preference."}
        </span>
      )}
    </div>
  );
}
