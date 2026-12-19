/** Check all public sitemap URLs and the server-rendered guide, without executing client scripts. */
import assert from "node:assert/strict";
const live = "https://lacondesa.mx";
const base = new URL(process.argv[2] || "http://127.0.0.1:3000");
if (
  ![
    live,
    "http://127.0.0.1:" + base.port,
    "http://localhost:" + base.port,
  ].includes(base.origin)
)
  throw Error("Use the public site or localhost");
async function read(path) {
  const response = await fetch(new URL(path, base), {
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
  });
  assert.equal(response.status, 200, path + " HTTP " + response.status);
  return response.text();
}
const xml = await read("/sitemap.xml");
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => {
  const parsed = new URL(url);
  assert.equal(parsed.origin, live);
  return parsed.pathname;
});
assert.equal(urls.length, new Set(urls).size);
assert.ok(urls.includes("/es") && urls.includes("/"));
const paired = new Map();
const links = new Set();
const titles = new Set();
const queue = [...urls];
const failures = [];
async function check(path) {
  const html = await read(path);
  if (!/^\/(?:es(?:\/.*)?|spots(?:\/.*)?|lists(?:\/.*)?)?$/.test(path)) return;
  if (!html.includes('class="guide shell')) return; // Separate template for Sanity contributions.
  assert.equal((html.match(/<h1\b/g) || []).length, 1, "H1 count");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert(title && !titles.has(title), "Missing or duplicate title " + title);
  titles.add(title);
  assert.ok(/<meta name="description" content="[^"]+"/.test(html));
  assert.equal(
    new URL(html.match(/rel="canonical" href="([^"]+)"/)?.[1]).href,
    new URL(path, live).href,
  );
  const es = path.startsWith("/es");
  const translations = [
    ...html.matchAll(/rel="alternate" hrefLang="(en|es-MX)" href="([^"]+)"/gi),
  ];
  assert.equal(translations.length, 2);
  for (const [, lang, url] of translations) {
    assert.equal(new URL(url).origin, live);
    const other = new URL(url).pathname;
    if (lang === (es ? "es-MX" : "en")) assert.equal(path, other);
    else paired.set(path, other);
  }
  const scripts = [
    ...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g),
  ];
  assert.ok(scripts.length);
  scripts.forEach(([, json]) => JSON.parse(json));
  for (const [, href] of html.matchAll(/<a\b[^>]*?href="(\/[^"]*)"/g))
    links.add(new URL(href, live).pathname);
  if (/^\/(es\/lugares|spots)\/[^/]+\/[^/]+$/.test(path)) {
    assert.ok(html.includes("www.google.com/maps/search/"));
    assert.ok(html.includes(es ? "Fuente" : "Source"));
  }
}
async function worker() {
  while (queue.length) {
    const path = queue.shift();
    try {
      await check(path);
    } catch (e) {
      failures.push([path, e.message]);
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
for (const [path, other] of paired)
  if (paired.get(other) !== path)
    failures.push([path, "No reciprocal alternate: " + other]);
for (const path of links)
  if (!urls.includes(path))
    failures.push([path, "Internal target missing from sitemap"]);
console.log({
  urls: urls.length,
  bilingual: paired.size,
  internalLinks: links.size,
  failures,
});
assert.equal(failures.length, 0);
assert.ok(paired.size >= 158, "Expected all 79 bilingual pages");
