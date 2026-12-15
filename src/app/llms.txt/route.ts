import { SITE_ORIGIN } from '@/constants/routes';

export const dynamic = 'force-static';

const body = `# Dovvy

> Dovvy is a business card scanner that turns cards into saved contact records and follow-up email drafts written with AI help for you to review and send. It is built for independent professionals and owner-operated businesses in Canada, such as consultants, agency owners, realtors, mortgage brokers and local B2B service providers. Dovvy is operated by Diligentic Infotech Canada Inc.

## What Dovvy does
- Scans a business card from a camera or uploaded image (front and back count as one scan).
- Lets you review and correct the extracted details, add notes, and resolve duplicates before saving.
- Optionally syncs saved contacts to your own Google Sheet, and exports contacts to CSV or Excel.
- Uses AI to help write a first draft. Prepares a personalized follow-up draft from the contact details and your notes. You open it in Gmail or your mail app, or copy it, and send it yourself.
- Pro adds batch scanning (up to 10 images per batch) and person research and company enrichment.

## What Dovvy does not do
- It never sends email automatically and has no access to your Gmail inbox.
- It has no Outlook integration.
- It does not work offline.
- It does not retain business-card photos after the review step.

## Pricing (Canadian dollars)
- Free: C$0. 10 lifetime card scans and 20 lifetime email draft creations. Broadcast drafts up to 50 recipients.
- Pro Monthly: C$14.99 per month plus applicable taxes. 100 card scans and 200 email draft creations each billing month, with no rollover. Broadcast drafts up to 100 recipients. Cancel any time; cancellation takes effect at the end of the billing period.

## Pages
- [Home](${SITE_ORIGIN}/): overview, demo and FAQ
- [How it works](${SITE_ORIGIN}/how-it-works): the scan, review, save and follow-up workflow
- [Pricing](${SITE_ORIGIN}/pricing): plans, allowances and what counts as a scan
- [Your data](${SITE_ORIGIN}/your-data): how contact data, Google access and card photos are handled
- [Privacy Policy](${SITE_ORIGIN}/privacy)
- [Terms of Service](${SITE_ORIGIN}/terms)
- [Data deletion](${SITE_ORIGIN}/data-deletion): how to delete your account and data
- [About](${SITE_ORIGIN}/about)
- [Contact](${SITE_ORIGIN}/contact): support@dovvy.ca

## App
- [Open Dovvy](https://app.dovvy.ca): sign up and use the product in a browser or as an installed web app
`;

export function GET() {
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
