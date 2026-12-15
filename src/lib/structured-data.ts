import { APP_ROUTES, ROUTES, SITE_ORIGIN } from '@/constants/routes';

const ORG_ID = `${SITE_ORIGIN}/#organization`;
const SITE_ID = `${SITE_ORIGIN}/#website`;
const APP_ID = `${SITE_ORIGIN}/#software`;

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Dovvy',
      legalName: 'Diligentic Infotech Canada Inc.',
      url: SITE_ORIGIN,
      logo: `${SITE_ORIGIN}/branding/dovvy-logo-28f7b248ec.png`,
      email: 'support@dovvy.ca',
      areaServed: 'CA',
    },
    {
      '@type': 'WebSite',
      '@id': SITE_ID,
      url: SITE_ORIGIN,
      name: 'Dovvy',
      inLanguage: 'en-CA',
      publisher: { '@id': ORG_ID },
    },
  ],
};

// Keep prices and allowances in step with the product (see pricing-cards.tsx).
export const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': APP_ID,
  name: 'Dovvy',
  url: SITE_ORIGIN,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web browser; installable as a web app',
  description:
    'Dovvy scans business cards, lets you review and save the contact details, optionally syncs them to your own Google Sheet, and prepares follow-up drafts, written with AI help, that you review and send from your own email.',
  publisher: { '@id': ORG_ID },
  installUrl: APP_ROUTES.INSTALL,
  offers: [
    {
      '@type': 'Offer',
      name: 'Free',
      price: '0',
      priceCurrency: 'CAD',
      description:
        '10 lifetime card scans and 20 lifetime email draft creations.',
      url: `${SITE_ORIGIN}${ROUTES.PRICING}`,
    },
    {
      '@type': 'Offer',
      name: 'Pro Monthly',
      price: '14.99',
      priceCurrency: 'CAD',
      description:
        'Per month, plus applicable taxes. 100 card scans and 200 email draft creations each billing month, plus batch scanning and person research.',
      url: `${SITE_ORIGIN}${ROUTES.PRICING}`,
    },
  ],
};

export function faqSchema(items: string[][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}
