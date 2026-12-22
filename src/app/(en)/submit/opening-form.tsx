"use client";

import { useState } from "react";
import { IllustratedHeading } from "@/components/guide/illustration";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  checkPhotos,
  IMAGE_TYPES,
  NEIGHBORHOODS,
  PLACE_TYPES,
} from "@/app/api/submit-opening/fields";
import { sendOpening } from "./send-opening";

const typeLabels: Record<string, string> = {
  Restaurant: "Restaurante",
  Bar: "Bar",
  "Coffee Shop": "Cafetería",
  Barbershop: "Barbería",
  Shop: "Tienda",
  Gallery: "Galería",
  Other: "Otro",
};

const input =
  "w-full border border-border bg-background px-3 py-2 text-foreground text-sm focus:outline-none focus:border-primary";
const label = "block text-sm font-medium text-foreground mb-1.5";
const heading = "font-serif text-lg font-semibold text-foreground mb-6";

type Status = "idle" | "loading" | Awaited<ReturnType<typeof sendOpening>>;

export function OpeningForm({ lang }: { lang: "es" | "en" }) {
  const es = lang === "es";
  const [soon, setSoon] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const busy = status === "loading";
  const issue = checkPhotos(photos);
  const messages = {
    count: es
      ? "Elige hasta tres fotos. Quita las que sobren."
      : "Choose up to three photos. Remove the extra files.",
    format: es
      ? "Quita los archivos vacíos o que no sean JPG o PNG."
      : "Remove empty files and any files that aren’t JPG or PNG.",
    size: es
      ? "El envío supera los 4 MB. Quita una foto o elige una más pequeña."
      : "The submission exceeds 4 MB. Remove a photo or choose a smaller one.",
    limit: es
      ? "Espera diez minutos entre envíos."
      : "Please wait ten minutes between openings.",
    invalid: es
      ? "Revisa los datos y comprueba que las fotos sean JPG o PNG válidas."
      : "Check your details and make sure your photos are valid JPG or PNG files.",
    unavailable: es
      ? "No pudimos confirmar el envío. Conservamos tus datos y fotos en esta página para que lo intentes de nuevo."
      : "We couldn’t confirm delivery. Your submission and photos are still here. Please try again.",
  };

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || issue) return;
    const data = new FormData(event.currentTarget);
    data.delete("photos");
    data.set("openingSoon", String(soon));
    const handle = String(data.get("instagram") ?? "").trim();
    if (handle && !handle.startsWith("@")) data.set("instagram", "@" + handle);
    setStatus("loading");
    setStatus(await sendOpening(data, photos));
  }

  if (status === "sent") {
    return (
      <main lang={lang} className="pt-20 lg:pt-24 min-h-screen bg-background">
        <div
          role="status"
          className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center"
        >
          <h1 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground mb-4">
            {es ? "Gracias por contarnos." : "Thanks for letting us know."}
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            {es
              ? "Recibimos tu propuesta. Si encaja en la guía, te escribiremos."
              : "We received your submission. If your place is a fit for the guide, we’ll be in touch."}
          </p>
        </div>
      </main>
    );
  }

  const error =
    issue ?? (status === "idle" || status === "loading" ? null : status);
  return (
    <main lang={lang} className="pt-20 lg:pt-24 min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <IllustratedHeading art="flowers">
          <h1 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground tracking-tight mb-4">
            {es
              ? "¿Abriste un lugar en la Condesa?"
              : "Open something new in La Condesa?"}
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            {es
              ? "Revisamos cada propuesta. Si tu lugar encaja en la guía, te escribiremos."
              : "We review every submission. If your place is a fit for the guide, we’ll be in touch."}
          </p>
        </IllustratedHeading>
        <form
          method="post"
          encType="multipart/form-data"
          action="/api/submit-opening"
          onSubmit={submit}
          onChange={() => {
            if (!busy) setStatus("idle");
          }}
          aria-busy={busy}
          className="max-w-xl mx-auto"
        >
          <fieldset disabled={busy} className="space-y-10">
            <section>
              <h2 className={heading}>
                {es ? "Sobre el lugar" : "About the place"}
              </h2>
              <div className="space-y-4">
                <label className={label}>
                  {es ? "Nombre del negocio" : "Business name"} *
                  <Input
                    name="businessName"
                    className={input}
                    required
                    minLength={2}
                    maxLength={140}
                  />
                </label>
                <label className={label}>
                  {es ? "Tipo de lugar" : "Type of place"} *
                  <select
                    name="placeType"
                    className={input}
                    required
                    defaultValue=""
                  >
                    <option value="">
                      {es ? "Elige una opción" : "Select"}
                    </option>
                    {PLACE_TYPES.map((value) => (
                      <option key={value} value={value}>
                        {es ? typeLabels[value] : value}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={label}>
                  {es ? "Dirección" : "Street address"} *
                  <Input
                    name="address"
                    className={input}
                    required
                    minLength={5}
                    maxLength={350}
                  />
                </label>
                <label className={label}>
                  {es ? "Colonia" : "Neighborhood"} *
                  <select
                    name="neighborhood"
                    className={input}
                    required
                    defaultValue=""
                  >
                    <option value="">
                      {es ? "Elige una opción" : "Select"}
                    </option>
                    {NEIGHBORHOODS.map((value) => (
                      <option key={value} value={value}>
                        {es && value === "Other" ? "Otra" : value}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    name="openingSoon"
                    value="true"
                    checked={soon}
                    onChange={(e) => setSoon(e.target.checked)}
                  />
                  {es ? "Próxima apertura" : "Opening soon"}
                </label>
                <label className={label} hidden={soon}>
                  {es ? "Fecha de apertura" : "Opening date"} *
                  <Input
                    type="date"
                    name="openingDate"
                    className={input}
                    disabled={soon}
                    required={!soon}
                  />
                </label>
                <label className={label}>
                  {es
                    ? "¿Qué hace especial a tu negocio? (20 a 300 caracteres)"
                    : "What makes your place special? (20–300 characters)"}{" "}
                  *
                  <textarea
                    name="description"
                    className={input}
                    rows={4}
                    required
                    minLength={20}
                    maxLength={300}
                  />
                </label>
              </div>
            </section>

            <section>
              <h2 className={heading}>{es ? "Contacto" : "Contact"}</h2>
              <div className="space-y-4">
                <label className={label}>
                  {es ? "Nombre de contacto" : "Contact name"} *
                  <Input
                    name="contactName"
                    className={input}
                    minLength={2}
                    maxLength={100}
                    required
                  />
                </label>
                <label className={label}>
                  {es ? "Correo electrónico" : "Email"} *
                  <Input
                    name="email"
                    type="email"
                    className={input}
                    maxLength={254}
                    required
                  />
                </label>
                <label className={label}>
                  {es ? "Teléfono o WhatsApp" : "Phone or WhatsApp"}
                  <Input
                    name="phone"
                    type="tel"
                    className={input}
                    maxLength={50}
                  />
                </label>
                <label className={label}>
                  Instagram
                  <Input
                    name="instagram"
                    className={input}
                    maxLength={119}
                    placeholder={es ? "@tu_negocio" : "@your_place"}
                  />
                </label>
                <label className={label}>
                  {es ? "Sitio web" : "Website"}
                  <Input
                    name="website"
                    type="url"
                    className={input}
                    maxLength={500}
                  />
                </label>
              </div>
            </section>

            <section>
              <h2 className={heading}>{es ? "Más información" : "Extras"}</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="photos" className={label}>
                    {es
                      ? "Hasta 3 fotos JPG o PNG"
                      : "Up to 3 JPG or PNG photos"}
                  </label>
                  <p
                    id="size-help"
                    className="text-xs text-muted-foreground mb-2"
                  >
                    {es
                      ? "Máximo 4 MB en total, incluidas las fotos y el formulario."
                      : "4 MB total, including all photos and the form."}
                  </p>
                  <input
                    id="photos"
                    type="file"
                    name="photos"
                    accept={IMAGE_TYPES.join(",")}
                    multiple
                    aria-describedby="size-help"
                    onChange={(event) => {
                      const selected = Array.from(event.target.files ?? []);
                      setPhotos((previous) => [...previous, ...selected]);
                      event.target.value = "";
                    }}
                    className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-3 file:border file:border-border file:bg-background file:text-foreground"
                  />
                  {photos.length > 0 && (
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      {photos.map((file, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <span className="break-all">{file.name}</span>
                          <button
                            type="button"
                            className="text-primary hover:underline"
                            onClick={() => {
                              setPhotos((previous) =>
                                previous.filter((_, i) => i !== index),
                              );
                              setStatus("idle");
                            }}
                          >
                            {es ? "Quitar" : "Remove"}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <label className={label}>
                  {es
                    ? "¿Algo más que quieras contarnos? (máximo 500 caracteres)"
                    : "Anything else you want us to know? (max 500 characters)"}
                  <textarea
                    name="extra"
                    rows={3}
                    maxLength={500}
                    className={input}
                  />
                </label>
                <label className="flex items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    value="true"
                    className="mt-1"
                  />
                  {es
                    ? "Autorizo a La Condesa a publicar en su directorio la información del lugar y las fotos que envío."
                    : "I agree that La Condesa may publish the place details and photos I submit in its directory."}{" "}
                  *
                </label>
              </div>
            </section>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {messages[error]}
              </p>
            )}
            <Button
              type="submit"
              disabled={busy || !!issue}
              className="w-full py-3 text-base font-medium"
            >
              {busy
                ? es
                  ? "Enviando…"
                  : "Sending…"
                : es
                  ? "Enviar apertura"
                  : "Submit opening"}
            </Button>
          </fieldset>
        </form>
      </div>
    </main>
  );
}
