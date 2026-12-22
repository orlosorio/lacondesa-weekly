# Deploy La Condesa

The Vercel project `lacondesamx` builds this Next.js app from `main` in `orlosorio/lacondesa-weekly`. Check the production alias at [lacondesa.mx](https://lacondesa.mx). The www hostname redirects to the apex.

## Configuration

Set production values in [Vercel](https://vercel.com/orlando-m8lcoms-projects/lacondesamx/settings/environment-variables) and deploy a new build after changes. Keep credentials out of Git and preview builds. Use a dedicated test recipient and a separate key for integration tests.

- Forms require `RESEND_API_KEY` as a server secret with sending access to the verified domain, `FROM_EMAIL` as a verified sender and `CONTACT_EMAIL` as the single inbox. Visitor addresses are used only for replies. The browser keeps the form open on a rejected send. The API returns success only when the provider confirms acceptance with an ID. Monitor delivery and bounces in Resend. Keep the receiving mailbox backed up.
- The newsletter uses `BEEHIIV_API_KEY` and `BEEHIIV_PUBLICATION_ID`. Only the dedicated signup endpoint subscribes a reader.
- Google Analytics and PostHog use `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST`. Keep the footer opt-out working in both languages.
- No editorial credentials, hosted editor or revalidation webhook are required. Changes to articles and photos take effect on deployment.

## Release checks

1. Run `npm ci`, `npm run test:forms`, `npx eslint src`, `npm run build` and `npx tsc --noEmit`. Run `npm start` and check the sitemap with `node scripts/check-guide.mjs http://127.0.0.1:3000`.
2. Verify the journal, contributor photos, both directories, contact, business requests, and newsletter. Check that `/submit` and `/nueva-apertura` offer the form when email is configured. They redirect to the respective business pages otherwise. Openings accept up to three JPG or PNG photos within a total request size of 4 MB.
3. Confirm the expected Git revision is live and run `node scripts/check-guide.mjs https://lacondesa.mx`. Check the legacy wall links redirect to the directory. Use synthetic data for authorized mail tests and confirm arrival in the inbox.
4. If delivery breaks, keep the form error visible and fix the sender, key or recipient. Roll back to a known good release using the same mail integration if necessary. Old builds that require the previous content service cannot run independently.
