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
- `components/contact-form.tsx` + `app/api/contact/route.ts` form → `CONTACT_WEBHOOK_URL` (`CONTACT_WEBHOOK_TOKEN` optional)
- `app/globals.css` all styling
- `next.config.ts` redirects `www` → apex and `/privacy-security` → `/your-data`
- `CARDPULSE_PUBLIC_WEBSITE_PLAN.md` original brief (old product name; price outdated: it is C$14.99, not C$13.99)

## Rules

- Never claim Dovvy sends email, works offline, retains card photos, or integrates with Outlook. It creates drafts the user sends.
- Demo data must stay clearly illustrative.
- A missing or failed contact delivery shows an error, never a fake success.
- Links to the product use `https://app.dovvy.ca`. `SignupLink` passes `?plan=free|monthly` and UTM values; the app's signup page did not read `plan` as of 2026-11-30.
