export const ROUTES = {
  HOME: '/',
  HOW_IT_WORKS: '/how-it-works',
  PRICING: '/pricing',
  YOUR_DATA: '/your-data',
  ABOUT: '/about',
  CONTACT: '/contact',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  DATA_DELETION: '/data-deletion',
  LEGACY_PRIVACY: '/privacy-security',
  PRIVACY_ENQUIRY: '/contact?topic=Privacy',
  OPEN_GRAPH_IMAGE: '/opengraph-image',
  SITEMAP: '/sitemap.xml',
  API_PREFIX: '/api/',
  CONTACT_API: '/api/contact',
} as const;

export const SITE_ORIGIN = 'https://dovvy.ca';

export const APP_ROUTES = {
  LOGIN: 'https://app.dovvy.ca/login',
  INSTALL: 'https://app.dovvy.ca/install',
  SIGNUP: 'https://app.dovvy.ca/signup',
} as const;

export const PUBLIC_ROUTES = [
  ROUTES.HOME,
  ROUTES.HOW_IT_WORKS,
  ROUTES.PRICING,
  ROUTES.YOUR_DATA,
  ROUTES.ABOUT,
  ROUTES.CONTACT,
  ROUTES.PRIVACY,
  ROUTES.TERMS,
  ROUTES.DATA_DELETION,
];
