# La Condesa Weekly

A bilingual Next.js guide to Mexico City. English runs at `/`, Spanish at `/es`. The journal and newsletter retain their English routes. About and Team pages and both lead editors have paired Spanish and English URLs. The two route groups provide the correct document language at build time.

## Directory and guides

The paired routes are `/spots` and `/es/lugares` for places, plus `/lists` and `/es/guias` for editorial lists. Visitors save places in their browser. No account is needed.

1. Add a verified place to `src/lib/guide/places.ts` with a stable key, public slug, street address, source link and text in both languages. Add a complementary stop in `pairings.ts`.
2. Reference the key in `src/lib/guide/guides.ts`. Use a unique slug per language. Add the cover to `public/images/postales`. Enable a walking route only for stops in walking order.
3. The site generates paths, related links, alternate language links and sitemap entries from these records. The English directory also supports full profiles with photographs from `src/content/collections.ts`. Local records take precedence when the URLs match.
4. After building and starting the app, run `node scripts/check-guide.mjs http://127.0.0.1:3000` to check all sitemap responses and the guide metadata, cross-links and structured data.

For real photographs, follow the [editorial photography guide](docs/FOTOGRAFIA.md). Assign guide covers and place photographs in `src/lib/guide/photos.ts`.

Illustrated covers are local WebPs in `public/images/postales`. Set `art` to the filename without the extension. The three homepage features also use a `-mobile.webp` crop. Neighborhood and place assignments live in `src/lib/guide/art.ts`. Use a landmark illustration only for its actual location. Journal entries select a cover by its `art` field. Profile photos and venue galleries stay separate.

## Editorial content

- Add a JSON file to `src/content/journal` and include it in the ordered list in `index.ts`. Keep the slug stable. A post can contain paragraphs, links, bold spans, headings, quotes and local photos.
- Edit author records in `src/content/team-profiles.json` and save their portraits under `public/images/team`.
- Edit English interviews, newsletter issues and detailed restaurant profiles in `src/content/collections.ts`. Keep unpublished material and private correspondence out of this public repository.

`/listas`, `/listas/[slug]` and `/contacto` redirect to their English routes. `/equipo` redirects to `/es/equipo`. The static `/historias` portraits contain different content from the English interviews and remain accessible through existing URLs.

Reading pages have no exit popup, sticky subscription bar, or subscription form inserted into the article body.

---

## Search and sharing

- Edit the public biographies in `src/lib/guide/editors.ts`. The journal references authors by slug. Use individual bylines only on credited work.
- The directory and guide records feed the sitemap, language links, social cards, `/llms.txt` and `/llms-full.txt`. Add new fixed page artwork to `src/lib/guide/cards.ts`. The JPEG route uses the local Libre Caslon Text font under its included OFL license.
- The source for the browser and home-screen icons is `public/icon.svg`. Run `node scripts/build-icons.mjs` after changing it. Check the sitemap, internal links, metadata and images with `node scripts/check-guide.mjs https://lacondesa.mx` after deployment.

## 1. Run the site locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000. All published content lives in this repository. For optional integrations, copy `.env.local.example` to `.env.local`. Run `npm run test:forms` to check delivery behavior with a simulated provider. See [DEPLOY.md](DEPLOY.md) for production setup and verification.
