# Dovvy public website

Marketing site for `dovvy.ca`. Next.js App Router, TypeScript, Framer Motion, Lucide. No auth, billing, analytics or service worker on this origin. Details and launch checklist: `README.md`.

## Commands

```sh
npm run dev
npm run typecheck
npm run build && npm start
npm run check:routes     # needs the server running
npm run check:browser    # needs the server and local Chrome
```

## Where things are

- `app/page.tsx` home
- `app/[slug]/page.tsx` all other pages: `how-it-works`, `pricing`, `your-data`, `about`, `contact`, `privacy`, `terms`, `data-deletion`. A new page is an entry in `pages` there (also check `app/sitemap.ts`).
- `components/site.tsx` header, footer, `SignupLink`, demo, pricing cards, FAQ
- `components/legal.tsx` privacy policy and terms
- `components/contact-form.tsx` + `app/api/contact/route.ts` form → Brevo email to support@dovvy.ca (`BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, optional `BREVO_SENDER_NAME`)
- `app/globals.css` all styling
- SEO / AI visibility: `src/lib/structured-data.ts` (JSON-LD: Organization, SoftwareApplication, FAQPage), `src/app/llms.txt/route.ts`, `src/app/robots.ts` (AI crawlers allowed). Prices and allowances are hardcoded in the first two; update them with the pricing copy.
- Sitemap `lastmod` comes from git (`src/lib/last-modified.ts`): latest commit date of each page's source files (map in `src/app/sitemap.ts`), or now if they have uncommitted changes. Add new content files to that map. The build must run inside the git checkout, or dates are omitted.
- `next.config.ts` redirects `www` → apex and `/privacy-security` → `/your-data`
- `CARDPULSE_PUBLIC_WEBSITE_PLAN.md` original brief (old product name; price outdated: it is C$14.99, not C$13.99)

## Rules

- Never claim Dovvy sends email, works offline, retains card photos, or integrates with Outlook. It creates drafts the user sends.
- Demo data must stay clearly illustrative.
- A missing or failed contact delivery shows an error, never a fake success.
- Links to the product use `https://app.dovvy.ca`. `SignupLink` passes `?plan=free|monthly` and UTM values; the app's signup page did not read `plan` as of 2026-11-30.
