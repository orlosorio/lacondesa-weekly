"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, Check, Share2 } from "lucide-react";
import { track } from "@/lib/analytics";

interface EmailSignupProps {
  lang?: "es" | "en";
  variant?: "default" | "hero" | "inline" | "compact" | "popup";
  ctaText?: string;
  showSocialProof?: boolean;
  socialProofText?: string;
  className?: string;
}

export function EmailSignup({
  lang = "en",
  variant = "default",
  ctaText = "Subscribe - It's Free",
  showSocialProof = false,
  socialProofText = "Join 2,000+ Condesa insiders",
  className = "",
}: EmailSignupProps) {
  const es = lang === "es";
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const viewed = useRef(false);
  const started = useRef(false);

  const recordView = useCallback(() => {
    if (viewed.current || document.visibilityState !== "visible") return;
    const bounds = form.current?.getBoundingClientRect();
    if (
      !bounds?.width || !bounds.height ||
      bounds.bottom <= 0 || bounds.top >= window.innerHeight ||
      bounds.right <= 0 || bounds.left >= window.innerWidth
    ) return;
    viewed.current = true;
    track("newsletter_viewed");
  }, []);

  useEffect(() => {
    const node = form.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) recordView();
        if (viewed.current) observer.disconnect();
      },
      { threshold: 0.01 },
    );
    const observeWhenVisible = () => {
      observer.disconnect();
      if (!viewed.current && document.visibilityState === "visible")
        observer.observe(node);
    };
    observeWhenVisible();
    document.addEventListener("visibilitychange", observeWhenVisible);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", observeWhenVisible);
    };
  }, [recordView]);

  function recordStart() {
    if (started.current) return;
    recordView();
    started.current = true;
    track("newsletter_started");
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    recordStart();
    setEmail(e.target.value);
    if (status === "error") setStatus("idle");
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    recordStart();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success !== true) {
        setStatus("error");
        setErrorMsg(typeof data?.error === "string" ? data.error : "Something went wrong. Try again.");
        return;
      }
      setStatus("success");
      track("newsletter_subscribed");
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Try again.");
    }
  };

  if (status === "success") {
    return (
      <div className={`w-full ${className}`}>
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Check className="h-6 w-6 text-primary" />
          </div>
          <p className="text-lg font-medium text-foreground">
            {es?"¡Listo! Revisa tu correo.":"You’re in! Check your inbox."}
          </p>
          <p className="text-sm text-muted-foreground">
            {es?"El primer número llega este jueves.":"Your first issue arrives this Thursday."}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              {es?"Compartir":"Share with a neighbor"}
            </span>
            <button
              onClick={() => {
                navigator.share?.({
                  title: "La Condesa Weekly",
                  text: "Check out this newsletter about La Condesa",
                  url: "https://lacondesa.mx",
                }).catch(() => {});
              }}
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
              aria-label="Share"
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "popup") {
    return (
      <div className={`w-full ${className}`}>
        <form
          ref={form}
          onSubmit={handleSubmit}
          className="flex gap-4 flex-col sm:flex-row"
        >
          <input
            type="email"
            aria-label={es?"Correo electrónico":"Email address"}
            autoComplete="email"
            required
            placeholder={es?"Tu correo electrónico":"Enter your email"}
            value={email}
            onChange={handleChange}
            className="w-[300px] max-w-full min-w-0 rounded-lg border bg-white border-border h-14 text-lg px-5 shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center justify-center gap-2 rounded-lg transition-all disabled:pointer-events-none disabled:opacity-50 bg-primary hover:bg-primary/90 text-primary-foreground font-medium whitespace-nowrap h-14 px-10 text-lg"
          >
            {status === "loading" ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              ctaText
            )}
          </button>
        </form>
        {status === "error" && (
          <p className="mt-3 text-base text-red-600">{es?"Revisa tu correo o intenta de nuevo más tarde.":errorMsg}</p>
        )}
      </div>
    );
  }

  if (variant === "hero" || variant === "default") {
    return (
      <div className={`w-full ${className}`}>
        <form
          ref={form}
          onSubmit={handleSubmit}
          className="flex w-[550px] max-w-full gap-3 flex-col sm:flex-row"
        >
          <input
            type="email"
            aria-label={es?"Correo electrónico":"Email address"}
            autoComplete="email"
            required
            placeholder={es?"Tu correo electrónico":"Enter your email"}
            value={email}
            onChange={handleChange}
            className="w-[300px] max-w-full min-w-0 rounded-md border bg-white border-border h-12 text-base px-4 shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center justify-center gap-2 rounded-md transition-all disabled:pointer-events-none disabled:opacity-50 bg-primary hover:bg-primary/90 text-primary-foreground font-medium whitespace-nowrap h-12 px-8 text-base"
          >
            {status === "loading" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              ctaText
            )}
          </button>
        </form>
        {status === "error" && (
          <p className="mt-2 text-sm text-red-600">{es?"Revisa tu correo o intenta de nuevo más tarde.":errorMsg}</p>
        )}
        {showSocialProof && (
          <p className="text-sm text-muted-foreground mt-3">
            {socialProofText}
          </p>
        )}
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <form
        ref={form}
        onSubmit={handleSubmit}
        className={`flex gap-2 ${className}`}
      >
        <input
          type="email"
            aria-label={es?"Correo electrónico":"Email address"}
            autoComplete="email"
            required
          placeholder={es?"Tu correo electrónico":"Enter your email"}
          value={email}
          onChange={handleChange}
          className="w-full min-w-0 rounded-md border bg-white border-border h-10 text-base px-3 shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-md text-sm transition-all disabled:pointer-events-none disabled:opacity-50 bg-primary hover:bg-primary/90 text-primary-foreground font-medium whitespace-nowrap h-10 px-4"
        >
          {status === "loading" ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : (
            "Subscribe"
          )}
        </button>
      </form>
    );
  }

  // Inline variant (for blog articles)
  return (
    <div
      className={`p-6 bg-secondary rounded-lg border border-border ${className}`}
    >
      <p className="text-foreground font-medium mb-4">
        Like discovering places like this? Get the best of La Condesa in your
        inbox every week.
      </p>
      <div className="w-full max-w-md">
        <form
          ref={form}
          onSubmit={handleSubmit}
          className="flex gap-3 flex-row"
        >
          <input
            type="email"
            aria-label={es?"Correo electrónico":"Email address"}
            autoComplete="email"
            required
            placeholder={es?"Tu correo electrónico":"Enter your email"}
            value={email}
            onChange={handleChange}
            className="w-full min-w-0 rounded-md border bg-white border-border h-10 text-base px-3 shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center justify-center gap-2 rounded-md text-sm transition-all disabled:pointer-events-none disabled:opacity-50 bg-primary hover:bg-primary/90 text-primary-foreground font-medium whitespace-nowrap h-10 px-4"
          >
            {status === "loading" ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              "Subscribe Free"
            )}
          </button>
        </form>
        {status === "error" && (
          <p className="mt-2 text-sm text-red-600">{es?"Revisa tu correo o intenta de nuevo más tarde.":errorMsg}</p>
        )}
      </div>
    </div>
  );
}
