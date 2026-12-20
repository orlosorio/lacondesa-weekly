/** Check all public sitemap URLs and the server-rendered guide, without executing client scripts. */
import assert from "node:assert/strict";
import sharp from "sharp";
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
const modified = new Map();
for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const stamp = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
  if (stamp)
    modified.set(
      new URL(entry.match(/<loc>([^<]+)<\/loc>/)[1]).pathname,
      stamp,
    );
}
const datedPages = new Map();
const placeTypes = new Set();
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => {
  const parsed = new URL(url);
  assert.equal(parsed.origin, live);
  return parsed.pathname;
});
assert.equal(urls.length, new Set(urls).size);
assert.ok(urls.includes("/es") && urls.includes("/"));
const paired = new Map();
const links = new Set();
const artwork = new Set();
const titles = new Set();
const social = new Set();
const covers = { guides: new Set(), places: new Set() };
let neighborhoodViews = 0;
const queue = [...urls];
const failures = [];
async function check(path) {
  const html = await read(path);
  for (const [, url] of html.matchAll(
    /<(?:img|source|meta)\b[^>]*?(?:src(?:Set)?|content)="(?:https:\/\/lacondesa\.mx)?(\/images\/(?:postales|fotos)\/[a-z-]+\.webp)"/gi,
  )) {
    artwork.add(url);
  }
  if (path === "/es" || path === "/") {
    assert.equal((html.match(/class="cover-frame"/g) || []).length, 3);
    assert.ok(
      html.includes("/images/fotos/") && html.includes('class="photo-credit"'),
    );
  }
  for (const [, tag] of html.matchAll(
    /(<img\b[^>]+src="\/images\/fotos\/[^>]+>)/g,
  )) {
    assert.match(tag, /alt="[^"]+"/, "Missing photo description");
  }
  const es = /^\/(es|historias)(\/|$)/.test(path);
  assert.ok(
    html.includes(es ? '<html lang="es-MX"' : '<html lang="en"'),
    "Static language",
  );
  assert.equal((html.match(/<h1\b/g) || []).length, 1, "H1 count");
  const head = html.split("</head>")[0];
  for (const item of [
    'rel="manifest"',
    'rel="apple-touch-icon"',
    'rel="icon"',
    'property="og:image:width" content="1200"',
    'property="og:image:height" content="630"',
    'property="og:image:alt"',
    'name="twitter:card" content="summary_large_image"',
    'name="twitter:image:alt"',
    'property="og:type"',
    'property="og:description"',
    'property="og:title"',
  ])
    assert.ok(head.includes(item), "Missing " + item);
  assert.ok(!head.includes("noindex"), "Noindex URL in sitemap");
  const image = head.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(
    image && head.includes('name="twitter:image" content="' + image + '"'),
    "Missing or mismatched social image",
  );
  assert.equal(
    new URL(head.match(/property="og:url" content="([^"]+)"/)?.[1]).href,
    new URL(path, live).href,
  );
  if (image.startsWith(live + "/social/")) social.add(new URL(image).pathname);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert(title && !titles.has(title), "Missing or duplicate title " + title);
  titles.add(title);
  assert.ok(/<meta name="description" content="[^"]+"/.test(html));
  assert.equal(
    new URL(html.match(/rel="canonical" href="([^"]+)"/)?.[1]).href,
    new URL(path, live).href,
  );

  const business = es ? "/es/negocios" : "/business";
  if (path === business) {
    assert.ok(html.includes('action="/api/business"'));
    for (const value of ["listing", "content", "news"]) {
      assert.ok(
        html.includes('value="' + value + '"'),
        "Missing inquiry option",
      );
    }
  } else {
    assert.ok(
      html.includes('href="' + business + '"'),
      "Missing business link",
    );
  }
  const translations = [
    ...html.matchAll(/rel="alternate" hrefLang="(en|es-MX)" href="([^"]+)"/gi),
  ];
  if (
    path === "/" ||
    path.startsWith("/es/") ||
    path === "/es" ||
    translations.length
  )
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
  const nodes = scripts.map(([, json]) => JSON.parse(json));
  assert.ok(
    nodes.some((n) => n["@type"] !== "BreadcrumbList"),
    "Missing page schema",
  );
  for (const node of nodes) {
    assert.equal(node["@context"], "https://schema.org");
    assert.ok(node["@type"]);
    if (node.itemListElement) {
      const items = node.itemListElement;
      if (node.numberOfItems !== undefined)
        assert.equal(node.numberOfItems, items.length);
      items.forEach((item, i) => {
        assert.equal(item.position, i + 1);
        assert.ok(item.name);
        if (item.url?.startsWith(live + "/"))
          assert.ok(urls.includes(new URL(item.url).pathname), item.url);
      });
    }
  }
  const types = nodes.map((n) => n["@type"]);
  const guide = /^\/(es\/guias|lists)\/[^/]+$/.test(path);
  const listing = /^\/(es\/lugares|spots)\/[^/]+\/[^/]+$/.test(path);
  if (guide || path.startsWith("/blog/")) {
    const story = nodes.find((n) => n["@type"] === "Article");
    assert.ok(story?.headline && story.author?.name && story.publisher?.name);
    assert.equal(story.mainEntityOfPage, live + path);
    assert.equal(story.inLanguage, es ? "es-MX" : "en");
    assert.ok(
      Date.parse(story.dateModified) >= Date.parse(story.datePublished),
      "Invalid editorial dates",
    );
    const time = html.match(
      /<time class="updated" dateTime="([^"]+)">([\s\S]*?)<\/time>/i,
    );
    assert.equal(time?.[1], story.dateModified, "Visible update");
    assert.ok(time[2].includes(es ? "Actualizada el" : "Updated"));
    assert.equal(modified.get(path), story.dateModified, "Sitemap update");
    for (const [property, value] of [
      ["published_time", story.datePublished],
      ["modified_time", story.dateModified],
    ]) {
      assert.ok(
        head.includes(
          'property="article:' + property + '" content="' + value + '"',
        ),
        property,
      );
    }
    if (guide && translations.length) {
      const list = nodes.find((n) => n["@type"] === "ItemList");
      assert.equal(story.mainEntity["@id"], list["@id"]);
      for (const entry of list.itemListElement) {
        assert.equal(entry.item.url, entry.url);
        assert.ok(entry.item.address.streetAddress);
      }
    }
    datedPages.set(path, story.dateModified);
  }
  if ((guide || listing) && translations.length) {
    const lead = html.match(
      /<figure class="lead-photo">[\s\S]*?<\/figure>/,
    )?.[0];
    assert.ok(lead, "Missing lead photograph");
    const src = lead.match(
      /<img [^>]*src="(\/images\/fotos\/[a-z-]+\.webp)"/,
    )?.[1];
    assert.ok(
      src && lead.includes(src.replace(".webp", "-sm.webp")),
      "Missing responsive photograph",
    );
    assert.match(lead, /<figcaption class="photo-credit">.*?href="https:\/\//s);
    if (lead.includes("CC BY"))
      assert.ok(lead.includes("https://creativecommons.org/licenses/"));
    if (es) covers[guide ? "guides" : "places"].add(src);
    if (guide) {
      const inset = html.match(
        /<figure class="stop-photo">[\s\S]*?<\/figure>/,
      )?.[0];
      assert.ok(
        inset && !inset.includes(src),
        "Expected a different second photograph",
      );
    }
    if (listing) {
      const context = lead.includes(es ? "Por la zona" : "In the neighborhood");
      const place = nodes.find((node) => node["@id"]?.endsWith("#place"));
      assert.ok(place, "Missing place schema");
      assert.equal(place.url, live + path);
      assert.ok(place.name && place.address.streetAddress && place.hasMap);
      assert.equal(place.address.addressCountry, "MX");
      placeTypes.add(place["@type"]);
      assert.equal(
        place.image,
        context ? undefined : live + src,
        "Only use documented location photos in Place schema",
      );
      if (es && context) neighborhoodViews++;
    }
  }
  if (/^\/(team|es\/equipo)\/.+/.test(path))
    assert.ok(types.includes("ProfilePage"), "Missing author schema");
  if (path === "/about" || path === "/es/nosotros")
    assert.ok(types.includes("AboutPage"));
  if (path.startsWith("/blog/")) assert.ok(types.includes("Article"));
  if (guide) {
    assert.ok(
      types.includes("Article") && types.includes("ItemList"),
      "Guide structured data",
    );
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*?href="(\/[^"]*)"/g))
    links.add(new URL(href, live).pathname);
  if (listing) {
    assert.ok(html.includes("www.google.com/maps/search/"));
    assert.ok(html.includes(es ? "Fuente" : "Source"));
  }
}
async function worker(validate) {
  while (queue.length) {
    const path = queue.shift();
    try {
      await validate(path);
    } catch (e) {
      failures.push([path, e.message]);
    }
  }
}
await Promise.all(Array.from({ length: 4 }, () => worker(check)));
queue.push(...social);
await Promise.all(
  Array.from({ length: 4 }, () =>
    worker(async (path) => {
      const response = await fetch(new URL(path, base), {
        signal: AbortSignal.timeout(20000),
      });
      assert.equal(response.status, 200);
      assert.equal(
        response.headers.get("content-type")?.split(";")[0],
        "image/jpeg",
      );
      const info = await sharp(
        Buffer.from(await response.arrayBuffer()),
      ).metadata();
      assert.deepEqual(
        [info.format, info.width, info.height],
        ["jpeg", 1200, 630],
      );
    }),
  ),
);
for (const file of ["/llms.txt", "/llms-full.txt"]) {
  const body = await read(file);
  assert.ok(
    body.startsWith("# La Condesa") &&
      body.includes("Mónica Belot") &&
      body.includes("Orlando Osorio"),
  );
  for (const url of urls.filter(
    (u) =>
      u.includes("/guias/") ||
      u.includes("/lists/") ||
      (file === "/llms-full.txt" &&
        (u.startsWith("/spots/") || u.startsWith("/es/lugares/"))),
  ))
    assert.ok(
      body.includes("(" + live + url + ")"),
      "Missing " + url + " in " + file,
    );
}
const manifest = JSON.parse(await read("/manifest.webmanifest"));
for (const icon of [
  ...manifest.icons,
  { src: "/apple-touch-icon.png", sizes: "180x180" },
  { src: "/favicon-96x96.png", sizes: "96x96" },
]) {
  const data = await fetch(new URL(icon.src, base));
  const info = await sharp(Buffer.from(await data.arrayBuffer())).metadata();
  assert.equal(info.width + "x" + info.height, icon.sizes);
}
const ico = await fetch(new URL("/favicon.ico", base));
const bytes = Buffer.from(await ico.arrayBuffer());
assert.equal(bytes.readUInt16LE(2), 1);
assert.ok(bytes.readUInt16LE(4) >= 5);
assert.ok((await read("/robots.txt")).includes(live + "/sitemap.xml"));
queue.push(...artwork);
async function checkArt(path) {
  const response = await fetch(new URL(path, base), {
    signal: AbortSignal.timeout(20000),
  });
  assert.equal(response.status, 200);
  assert.equal(
    response.headers.get("content-type")?.split(";")[0],
    "image/webp",
  );
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  assert.equal(bytes.readUInt32LE(4) + 8, bytes.length, "Incomplete WebP");
}
await Promise.all(Array.from({ length: 4 }, () => worker(checkArt)));
for (const [path, other] of paired) {
  assert.equal(
    datedPages.get(path),
    datedPages.get(other),
    "Translated update date",
  );
  if (paired.get(other) !== path)
    failures.push([path, "No reciprocal alternate: " + other]);
}
for (const path of links)
  if (!urls.includes(path))
    failures.push([path, "Internal target missing from sitemap"]);
console.log({
  urls: urls.length,
  datedPages: datedPages.size,
  placeTypes: placeTypes.size,
  artwork: artwork.size,
  guideCovers: covers.guides.size,
  placeCovers: covers.places.size,
  neighborhoodViews,
  social: social.size,
  bilingual: paired.size,
  internalLinks: links.size,
  failures,
});
assert.equal(failures.length, 0);
assert.ok(covers.guides.size >= 40 && covers.places.size >= 95);
assert.ok(paired.size >= 298, "Expected at least 149 bilingual pages");

assert.equal(paired.get("/business"), "/es/negocios");
assert.ok(
  [...paired.keys()].filter((path) => path.startsWith("/es/guias/")).length >=
    40,
);
assert.ok(
  [...paired.keys()].filter((path) => /^\/spots\/[^/]+\/[^/]+$/.test(path))
    .length >= 95,
);
