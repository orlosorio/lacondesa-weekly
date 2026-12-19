"use client";

import { useState, useSyncExternalStore } from "react";
import { Analytics } from "@vercel/analytics/react";

const subscribe = (notify: () => void) => {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
};
const readChoice = () => {
  try {
    return localStorage.getItem("cookie-consent") !== "declined";
  } catch {
    return false;
  }
};

export function CookieBanner({ es }: { es: boolean }) {
  // Wait for the browser preference before mounting the existing cookieless counter.
  const enabled = useSyncExternalStore(subscribe, readChoice, () => undefined);
  const [failed, setFailed] = useState(false);
  function toggle() {
    try {
      localStorage.setItem("cookie-consent", enabled ? "declined" : "accepted");
      // A fresh document also unloads an already injected analytics script.
      window.location.reload();
    } catch {
      setFailed(true);
    }
  }
  return (
    <div className="shell cookie">
      {enabled && <Analytics />}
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
