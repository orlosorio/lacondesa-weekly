# La Condesa Weekly

A bilingual Next.js guide to Mexico City. English runs at `/`, Spanish at `/es`. The journal and newsletter retain their English routes. About and Team pages and both lead editors have paired Spanish and English URLs. The two route groups provide the correct document language at build time.

## Directory and guides

The paired routes are `/spots` and `/es/lugares` for places, plus `/lists` and `/es/guias` for editorial lists. Visitors save places in their browser. No account is needed.

1. Add a verified place to `src/lib/guide/places.ts` with a stable key, public slug, street address, source link and text in both languages. Add a complementary stop in `pairings.ts`.
2. Reference the key in `src/lib/guide/guides.ts`. Use a unique slug per language. Add the cover to `public/images/postales`. Enable a walking route only for stops in walking order.
3. The site generates paths, related links, alternate language links and sitemap entries from these records. The English directory can also list published Sanity restaurants with photographs. Local records take precedence when the URLs match.
4. After building and starting the app, run `node scripts/check-guide.mjs http://127.0.0.1:3000` to check all sitemap responses and the guide metadata, cross-links and structured data.

For real photographs, follow the [editorial photography guide](docs/FOTOGRAFIA.md). Assign guide covers and place photographs in `src/lib/guide/photos.ts`.

Illustrated covers are local WebPs in `public/images/postales`. Set `art` to the filename without the extension. The three homepage features also use a `-mobile.webp` crop. Neighborhood and place assignments live in `src/lib/guide/art.ts`. Use a landmark illustration only for its actual location. The journal uses `src/lib/blog-images.ts` to select illustrated covers by slug and keeps Sanity images for other entries. Profile photos and venue galleries stay separate.

In `/studio`, use Journal for articles, People for interviews and Lists for additional English guides. Use slugs that are distinct from the bilingual guides. The other content types, authors and site settings remain available.

`/listas`, `/listas/[slug]` and `/contacto` redirect to their English routes. `/equipo` redirects to `/es/equipo`. The static `/historias` portraits contain different content from the CMS interviews and remain accessible through existing URLs.

Reading pages have no exit popup, sticky subscription bar, or subscription form inserted into the article body. The Sanity webhook at `/api/revalidate?secret=...` refreshes the home, editorial collections, matching detail pages, and sitemap; it requires `REVALIDATE_SECRET`.

---

## Search and sharing

- Edit the public biographies in `src/lib/guide/editors.ts`. The original portraits and article credits come from Sanity. Use individual bylines only on credited work.
- The directory and guide records feed the sitemap, language links, social cards, `/llms.txt` and `/llms-full.txt`. Add new fixed page artwork to `src/lib/guide/cards.ts`. The JPEG route uses the local Libre Caslon Text font under its included OFL license.
- The source for the browser and home-screen icons is `public/icon.svg`. Run `node scripts/build-icons.mjs` after changing it. Check the sitemap, internal links, metadata and images with `node scripts/check-guide.mjs https://lacondesa.mx` after deployment.

## 1. Run the site locally

```bash
npm install
npm run dev
```

Open **http://localhost:3000**. The site uses your existing `.env.local` (project ID `akhh5wfz`). If Sanity isn’t set up yet, the site still works with built-in placeholder content.

---

## 2. Sanity setup (one-time)

### Create a Sanity project (if you haven’t)

1. Go to **[sanity.io/manage](https://www.sanity.io/manage)** and sign in.
2. Create a project (or use the one with ID `akhh5wfz`).
3. Note the **Project ID** and **Dataset** (usually `production`).

### Configure CORS so the Studio can load

1. In [sanity.io/manage](https://www.sanity.io/manage), open your project.
2. Go to **API** → **CORS origins**.
3. Click **Add CORS origin** and add:
   - **Origin**: `http://localhost:3000`
   - Leave **Allow credentials** checked.
4. For production, add your real domain (e.g. `https://lacondesa.mx`) the same way.

### Open the content studio

With the dev server running:

- Open **http://localhost:3000/studio**

You’ll see the Sanity Studio where you manage:

- **Articles** – blog posts (title, slug, excerpt, category, date, featured image, body with rich text).
- **Stories (La Condesa)** – “Humans of”-style portrait stories for the **`/stories`** section (name, slug, category, hero photo, summary, interview Q&A, optional secondary photos). Publish at least one document for the collection page to list entries.
- **Archive Issues** – newsletter issues (number, title, date, slug).
- **Testimonials** – reader quotes for the homepage.
- **Site Settings** – single doc for subscriber count, open rate, social links, hero image.

---

## 3. Add content

### First time: create Site Settings

1. In the Studio sidebar, click **Site Settings**.
2. Create the document (it’s a singleton). Add subscriber count, open rate, Instagram/TikTok URLs, and optional hero image.
3. Publish.

### Add an article

1. Go to **Articles** → **Create new**.
2. Fill in **Title**, then click **Generate** on the **Slug** field.
3. Add **Excerpt**, **Category**, **Publish Date**, **Read time**, and **Featured image** (upload or select).
4. In **Body**, use the editor for paragraphs, headings (H2, H3), blockquotes, and links.
5. Click **Publish**.

### Add testimonials and archive issues

- **Testimonials**: Name, initials (e.g. MG), quote, detail (e.g. “Condesa resident, 3 years”). Use **Display order** to order them.
- **Archive issues**: Issue number, title, date, and slug (e.g. `issue-47`). Publish.

Once you have content in Sanity, the homepage, blog, and archive will use it automatically (with fallback to placeholder data if the API fails).

---

## 4. Environment variables

Your `.env.local` should have:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID="akhh5wfz"
NEXT_PUBLIC_SANITY_DATASET="production"
```

For draft content or private APIs you can add:

```env
SANITY_API_READ_TOKEN="your-token"
```

Create the token under **API** → **Tokens** in the Sanity dashboard.

To refresh **`/stories`** after publishing in Sanity (on-demand revalidation), set a random secret and call the webhook:

```env
REVALIDATE_SECRET="your-long-random-string"
```

Then configure a Sanity webhook (Manage → API → Webhooks) to `POST` to `https://your-domain.com/api/revalidate?secret=YOUR_SECRET` on create/update/delete of **historia** documents. See `.env.local.example` for variable names.

---

## 5. Build and deploy

```bash
npm run build
```

For Vercel:

1. Import the repo and deploy.
2. In the project settings, add the same env vars (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`).
3. In Sanity **API** → **CORS origins**, add your production URL (e.g. `https://lacondesa.mx` or your Vercel URL).

---

## 6. Quick reference

| What              | Where / How                                      |
|-------------------|--------------------------------------------------|
| Run site          | `npm run dev` → http://localhost:3000            |
| Edit content      | http://localhost:3000/studio                     |
| Sanity dashboard  | [sanity.io/manage](https://www.sanity.io/manage) |
| CORS settings     | Sanity project → API → CORS origins              |
| Env vars          | `.env.local` (don’t commit secrets)              |

If something doesn’t load (e.g. Studio or images), check CORS and that `NEXT_PUBLIC_SANITY_PROJECT_ID` matches your Sanity project.
