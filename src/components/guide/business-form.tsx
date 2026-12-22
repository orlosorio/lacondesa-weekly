"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { track } from "@/lib/analytics";
import type { Lang } from "@/lib/guide/places";

const options = {
  listing: {
    es: [
      "Solicitar una ficha",
      "Agrega tu negocio al directorio o actualiza una ficha existente.",
      "¿Qué quieres que sepan los vecinos?",
      "Incluye la dirección, los horarios y qué ofrece el lugar. Si ya tienes ficha, indica qué cambió.",
    ],
    en: [
      "Request a listing",
      "Add your business to the directory or update an existing entry.",
      "What should neighbors know?",
      "Include your address, opening hours and what you offer. For existing listings, tell us what’s changed.",
    ],
  },
  content: {
    es: [
      "Encargar contenido",
      "Pide una cotización para un artículo, una sesión de fotos o una colaboración.",
      "¿Qué te gustaría que creáramos?",
      "Cuéntanos qué quieres comunicar, dónde publicarías el contenido y para cuándo lo necesitas.",
    ],
    en: [
      "Commission content",
      "Get a quote for a feature, a photo shoot or a partnership.",
      "What would you like us to create?",
      "Tell us about your idea, where you’d like to publish it and when you need it.",
    ],
  },
  news: {
    es: [
      "Enviar una noticia",
      "Propón una apertura, un evento o una historia para la revista.",
      "¿Qué está pasando en el barrio?",
      "Dinos qué, cuándo y dónde. Agrega un enlace al programa o al material de prensa si lo tienes.",
    ],
    en: [
      "Share news",
      "Pitch an opening, an event or a neighborhood story to the editors.",
      "What’s happening in the neighborhood?",
      "Tell us what’s happening, when and where. Include a program or press kit link if available.",
    ],
  },
};
type Kind = keyof typeof options;

export default function BusinessForm({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const [kind, setKind] = useState<Kind>("listing");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const confirmation = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
    function fromHash() {
      const key = window.location.hash.slice(1);
      if (key === "listing" || key === "content" || key === "news")
        setKind(key);
    }
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  useEffect(() => {
    if (state === "sent") confirmation.current?.focus();
  }, [state]);

  function recordStart(requestKind: Kind) {
    if (started.current) return;
    started.current = true;
    track("business_form_started", { request_kind: requestKind });
  }

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    setError("");
    const values = Object.fromEntries(new FormData(e.currentTarget));
    if (!values.website) recordStart(kind);
    setState("sending");
    try {
      const response = await fetch("/api/business", {
        method: "POST",
        mode: "same-origin",
        redirect: "error",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, language: lang }),
      });
      if (response.status === 201 && (await response.json())?.success === true) {
        setState("sent");
        if (!values.website) track("generate_lead", { request_kind: kind });
        return;
      }
      if (response.status === 429)
        setError(
          es
            ? "Se alcanzó el límite de intentos. Vuelve a intentarlo en una hora."
            : "Too many requests. Please try again in an hour.",
        );
      else if (response.status === 400)
        setError(
          es
            ? "Revisa tus datos y escribe al menos 10 caracteres en el mensaje."
            : "Check your details and include at least 10 characters in your message.",
        );
      else throw new Error();
    } catch {
      setError(
        es
          ? "No pudimos confirmar el envío. Conservamos tu texto en esta página para que lo intentes de nuevo."
          : "We couldn’t confirm receipt. Your text is still here so you can try again.",
      );
    }
    setState("idle");
  }

  if (state === "sent")
    return (
      <div
        ref={confirmation}
        role="status"
        tabIndex={-1}
        className="inquiry-done"
      >
        <p className="kicker">{options[kind][lang][0]}</p>
        <h2>
          {es ? "Gracias por escribirnos" : "Thanks for getting in touch"}
        </h2>
        <p>
          {es
            ? "Recibimos tu solicitud. El equipo la revisará y podrá responderte al correo que nos dejaste."
            : "We received your request. Our team will review it and can reach you at the email you provided."}
        </p>
        <button
          type="button"
          className="under"
          onClick={() => {
            started.current = false;
            setState("idle");
          }}
        >
          {es ? "Enviar otra solicitud" : "Send another request"}{" "}
          <ArrowUpRight size={16} />
        </button>
      </div>
    );

  return (
    <form
      className="inquiry"
      onSubmit={send}
      method="post"
      action="/api/business"
      aria-busy={state === "sending"}
    >
      <fieldset className="inquiry-options" disabled={state === "sending"}>
        <legend className="kicker">
          {es ? "¿Cómo podemos ayudarte?" : "How can we help?"}
        </legend>
        {(Object.keys(options) as Kind[]).map((k) => (
          <label key={k}>
            <input
              type="radio"
              name="kind"
              value={k}
              checked={kind === k}
              onChange={() => {
                recordStart(k);
                setKind(k);
              }}
            />
            <span>
              <strong>{options[k][lang][0]}</strong>
              {options[k][lang][1]}
            </span>
          </label>
        ))}
      </fieldset>
      <fieldset
        className="inquiry-fields"
        disabled={state === "sending"}
        onInput={(event) => {
          if (
            event.target instanceof HTMLInputElement &&
            event.target.type === "hidden"
          )
            return;
          recordStart(kind);
        }}
      >
        <legend className="kicker">
          {es ? "Datos de contacto" : "Contact details"}
        </legend>
        <label>
          {es ? "Nombre del negocio" : "Business name"}
          <input
            name="business"
            autoComplete="organization"
            required
            maxLength={140}
          />
        </label>
        <label>
          {es ? "Colonia" : "Neighborhood"}
          <input name="area" required maxLength={120} />
        </label>
        <label>
          {es ? "Tu nombre" : "Your name"}
          <input name="name" required autoComplete="name" maxLength={100} />
        </label>
        <label>
          {es ? "Correo electrónico" : "Email address"}
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
        <label className="inquiry-wide">
          {es
            ? "Sitio web o Instagram (opcional)"
            : "Website or Instagram (optional)"}
          <input name="profile" maxLength={350} autoCapitalize="none" />
        </label>
        <input name="website" type="hidden" defaultValue="" />
        <label className="inquiry-wide">
          {options[kind][lang][2]}
          <span className="inquiry-note">{options[kind][lang][3]}</span>
          <textarea
            name="message"
            required
            rows={5}
            minLength={10}
            maxLength={3000}
          />
        </label>
        <div className="inquiry-wide">
          <p className="inquiry-note">
            {kind === "content"
              ? es
                ? "Identificamos las colaboraciones pagadas como contenido patrocinado."
                : "We label paid collaborations as sponsored content."
              : es
                ? "La redacción revisa cada propuesta y decide qué publicar."
                : "Our editors review each submission and decide what to publish."}{" "}
            {es
              ? "Usaremos tus datos de contacto para responderte."
              : "We’ll use your contact details to respond."}{" "}
            <a href="/privacy" target="_blank" rel="noopener noreferrer">
              {es ? "Privacidad" : "Privacy policy"}
            </a>
          </p>
          {error && <p role="alert">{error}</p>}
          <button type="submit" className="pill">
            {state === "sending"
              ? es
                ? "Enviando…"
                : "Sending…"
              : es
                ? "Enviar solicitud"
                : "Send request"}
            <ArrowUpRight size={17} />
          </button>
        </div>
      </fieldset>
    </form>
  );
}
