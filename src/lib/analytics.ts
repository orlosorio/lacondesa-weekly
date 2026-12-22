// Public pages only. Keep the same opt-out and storage failure behavior as the footer.
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const projectKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const apiHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;

export function analyticsAllowed() {
  try {
    return localStorage.getItem("cookie-consent") !== "declined";
  } catch {
    return false;
  }
}

type EventName =
  | "page_view"
  | "directory_viewed"
  | "directory_search"
  | "directory_filtered"
  | "place_viewed"
  | "place_saved"
  | "place_unsaved"
  | "map_opened"
  | "guide_viewed"
  | "route_opened"
  | "article_viewed"
  | "newsletter_viewed"
  | "newsletter_started"
  | "newsletter_subscribed"
  | "business_viewed"
  | "business_form_started"
  | "generate_lead"
  | "contact_form_started"
  | "contact_submitted";

type Details = {
  result_count?: number;
  filter_type?: "area" | "saved" | "category";
  request_kind?: "listing" | "news" | "content";
  place_slug?: string;
};

const viewEvents: Record<string, EventName> = {
  directory: "directory_viewed",
  place: "place_viewed",
  guide: "guide_viewed",
  article: "article_viewed",
  business: "business_viewed",
};

function pageInfo() {
  // Never send the search string, hash or arbitrary free-form 404 paths.
  const path = location.pathname;
  const parts = path.split("/").filter(Boolean);
  const spanish = parts[0] === "es" || parts[0] === "historias";
  if (parts[0] === "es") parts.shift();
  const [root, slug, place] = parts;
  const safe =
    parts.length <= 3 && parts.every((s) => /^[a-z0-9_-]{1,120}$/i.test(s));
  const directory = root === "spots" || root === "lugares";
  const guides = root === "lists" || root === "guias";
  let page_type = "other";
  if (!root) page_type = "home";
  else if (directory) page_type = place ? "place" : "directory";
  else if (guides) page_type = slug ? "guide" : "guides";
  else if (root === "business" || root === "negocios") page_type = "business";
  else if (["blog", "stories", "historias"].includes(root))
    page_type = slug ? "article" : "journal";
  else if (
    [
      "team",
      "equipo",
      "about",
      "nosotros",
      "subscribe",
      "contact",
      "archive",
      "terms",
      "privacy",
      "categoria",
      "wall-of-love",
      "submit",
      "advertise",
      "nueva-apertura",
    ].includes(root)
  )
    page_type = root;
  if (!safe || document.title.startsWith("404:")) page_type = "other";
  const pathname = page_type !== "other" ? path : "/other";
  return {
    pathname,
    page_type,
    site_language: spanish ? "es" : "en",
    ...(page_type === "place" && { place_slug: place }),
    ...(page_type === "guide" && { guide_slug: slug }),
  };
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function initGoogle() {
  if (!gaId || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // Google requires an Arguments object in the data layer.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  // This Google tag can emit a default view as soon as it handles "js".
  // Apply the URL and privacy rules before that first hit, including on full reloads.
  const settings = {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + pageInfo().pathname,
    page_referrer: referrer,
  };
  window.gtag("set", settings);
  window.gtag("js", new Date());
  window.gtag("config", gaId, settings);
  const script = document.createElement("script");
  script.async = true;
  script.src =
    "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaId);
  document.head.appendChild(script);
}

// Keep just the referring origin for acquisition. A same-site referrer can contain a search.
let referrer = "";
let lastPage = "";
let hog:
  | Promise<
      import("posthog-js/dist/module.slim.no-external").PostHog | undefined
    >
  | undefined;

function loadPostHog() {
  if (!projectKey || !apiHost) return;
  return (hog ??= import("posthog-js/dist/module.slim.no-external")
    .then(({ default: client }) => {
      if (!analyticsAllowed()) return;
      client.init(projectKey, {
        api_host: apiHost,
        persistence: "localStorage",
        person_profiles: "never",
        autocapture: false,
        capture_pageview: false,
        capture_pageleave: false,
        capture_performance: false,
        capture_heatmaps: false,
        capture_dead_clicks: false,
        disable_session_recording: true,
        disable_surveys: true,
        disable_external_dependency_loading: true,
        advanced_disable_flags: true,
        save_referrer: false,
        save_campaign_params: false,
        disable_capture_url_hashes: true,
        request_batching: false,
        disable_compression: true,
        before_send: (event) => {
          if (!event || !analyticsAllowed()) return null;
          // Strip automatic URL and acquisition fields, including nested first-touch data.
          client.unregister("$client_session_props");
          const props = event.properties;
          for (const key of Object.keys(props)) {
            if (
              /^(?:\$set|\$initial_|\$session_entry_|\$search_engine|\$referrer|\$referring_domain|utm_)/.test(
                key,
              )
            )
              delete props[key];
          }
          return event;
        },
      });
      return client;
    })
    .catch(() => {
      hog = undefined;
      return undefined;
    }));
}

export function track(event: EventName, details: Details = {}) {
  if (
    typeof window === "undefined" ||
    !analyticsAllowed() ||
    /^\/studio(?:\/|$)/.test(location.pathname)
  )
    return;
  const { pathname, ...context } = pageInfo();
  const url = location.origin + pathname;
  const props = { ...context, ...details };
  if (gaId) {
    initGoogle();
    window.gtag?.("event", event, {
      ...props,
      page_location: url,
      page_referrer: referrer,
    });
  }
  void loadPostHog()
    ?.then((client) => {
      if (!client || !analyticsAllowed()) return;
      client.capture(event === "page_view" ? "$pageview" : event, {
        ...props,
        $pathname: pathname,
        $current_url: url,
        referring_site: referrer ? new URL(referrer).hostname : "Direct",
      });
    })
    .catch(() => undefined);
}

export function recordPage() {
  if (lastPage === location.pathname || !analyticsAllowed()) return;
  if (gaId) Object.assign(window, { ["ga-disable-" + gaId]: false });
  if (!lastPage && /^https?:\/\//.test(document.referrer)) {
    referrer = new URL(document.referrer).origin;
  }
  lastPage = location.pathname;
  track("page_view");
  const specific = viewEvents[pageInfo().page_type];
  if (specific) track(specific);
}

export function recordLink(event: MouseEvent) {
  const link =
    event.target instanceof Element
      ? event.target.closest<HTMLAnchorElement>("a[data-analytics]")
      : null;
  if (link?.dataset.analytics === "map_opened") {
    const slug = link.dataset.placeSlug;
    track(
      "map_opened",
      slug && /^[a-z0-9_-]+$/.test(slug) ? { place_slug: slug } : {},
    );
  }
  if (link?.dataset.analytics === "route_opened") track("route_opened");
}

export function disableAnalytics() {
  if (gaId) Object.assign(window, { ["ga-disable-" + gaId]: true });
  lastPage = "";
}
