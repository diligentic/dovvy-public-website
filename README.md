# Dovvy public website

Next.js App Router, TypeScript, Framer Motion, and Lucide. This repository is the marketing site only; the product and installable PWA remain at `app.dovvy.ca`.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. On Windows PowerShell where script execution is restricted, use `npm.cmd` instead of `npm`.

```sh
npm run typecheck
npm run build
npm start
```

With the production server running, use `npm run check:routes` and `npm run check:browser`. Set `TEST_ORIGIN` to override `http://127.0.0.1:3000`. The browser check uses locally installed Chrome, tests all nine pages at 1440, 1024, 768, 390, and 320 pixels, and checks the demo, mobile navigation, FAQ, campaign attribution, contact error state, and runtime errors. Screenshots are saved in the ignored `.qa/` directory. These checks assume contact delivery is intentionally unconfigured, so they never send an external message.

## Source architecture

```text
src/
  app/
    page.tsx            # Home page
    about/ contact/ pricing/ how-it-works/
    your-data/ privacy/ terms/ data-deletion/  # Each contains page.tsx
    api/contact/        # Existing contact validation and webhook delivery
    ...                 # Root layout, CSS, 404, and metadata routes
  components/
    common/             # Brand, navigation, footer, signup link, FAQ, CTA
    ui/                 # Eyebrow and motion reveal primitives
    features/
      home/             # Homepage sections
      content/          # Content for each named page
      demo/             # Product preview and interactive demo stages
      pricing/
      install/
      contact/
      legal/
  hooks/                # Signup attribution, mobile navigation, contact state
  constants/            # Routes, navigation, page copy, FAQs, install instructions
  services/             # Existing contact submission request
```

The `@/*` alias points to `src/*`. Component folders expose `index.ts` barrels; route files compose feature components. The root layout retains the shared shell so the 404 page keeps the same navigation and footer. The footer stays a Client Component to preserve its existing browser-rendered copyright year.

This site has no authentication or roles, so it needs no protected/private groups or proxy. The two existing application requests remain in the contact service and server contact handler; there is no generic API client. Server-only webhook environment access stays in the handler. No unused store, utility, or shared-type folders are introduced.

TypeScript strict mode and unused-local/parameter checks run during builds. Prettier settings are in `.prettierrc.json`. Run `npm run format` to format source, scripts, and project configuration, or `npm run format:check` to check formatting without changing files. Prettier is a development dependency. ESLint is not installed, and there is no `lint` script.

## Included

All eleven homepage sections from `Dovvy_PUBLIC_WEBSITE_PLAN.md`, plus How It Works, Pricing, Privacy & Security, About, Contact, Privacy, Terms, and Data Deletion routes. The product preview uses explicitly illustrative data, editable demo fields, and a four-stage workflow. No authentication, billing, or PWA service worker runs on this origin.

Signup links send `plan=free` or `plan=monthly` to the app origin. Approved, bounded UTM values are carried across navigation. The app must honor the tier intent and select its own trusted server-side price. No analytics provider is installed.

Install App links open the product homepage directly. The existing product uses the browser’s installation controls; there is no `/install` route. The marketing website explains browser installation and does not attempt to trigger a cross-origin install prompt.

## Contact delivery

Copy `.env.example` to `.env.local` and set `BREVO_API_KEY` and `BREVO_SENDER_EMAIL` (a Brevo-verified sender; `BREVO_SENDER_NAME` optional). Each valid enquiry is emailed to support@dovvy.ca via the Brevo API with the submitter as reply-to. Secrets are server-only. A missing or failed delivery service produces an explicit error, never a simulated success. The form uses server validation, an origin check, a honeypot, bounded payloads, and a five-request / 15-minute per-process limiter. Deploy with trusted proxy IP handling and a shared edge/durable rate limiter for multiple instances. The in-memory limiter is not a distributed production spam service.

## Launch dependencies

The brief does not include the dashboard screenshot; the visuals use the supplied brand palette and must be compared with the actual dashboard before launch.

- Supply the legal company identity, verified support contact, final Privacy Policy and Terms.
- Approve Free allowance/reset and feature rules, payment-card requirements, cancellation effective date, retention period, and draft limits. These have deliberately not been inferred.
- Verify product entitlements, pricing, Google scopes/processors, self-service cancellation, and all marketing claims against the existing app.
- Configure and verify the contact delivery service, trusted proxy handling, shared rate limiting, privacy disclosures, and operational deletion process.
- Legal pages are clearly marked drafts and set to `noindex`; replace their copy, remove the draft status and indexing exception, and add them to the sitemap once approved.
- Configure production DNS/TLS and host this Next.js app on `Dovvy.com`; the Next configuration redirects `www.Dovvy.com` permanently to the canonical host. Keep product cookies, OAuth, APIs, manifest, and service worker on the app origin.
- Typography uses Google Fonts with local system fallbacks. Self-host approved fonts if required by the final privacy policy.

No hosting, payment, email, analytics, or product-account credentials are included. This implementation is a local, reviewable website; it does not deploy or modify the product app.
