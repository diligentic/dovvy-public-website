import type { MetadataRoute } from 'next';
import { PUBLIC_ROUTES, ROUTES, SITE_ORIGIN } from '@/constants/routes';
import { lastModified } from '@/lib/last-modified';

const F = 'src/components/features';

// Source files whose changes affect each page's content. Shared chrome
// (layout, header, footer, global CSS) is deliberately left out so it does
// not bump every page.
const CONTENT_SOURCES: Record<string, string[]> = {
  [ROUTES.HOME]: [
    'src/app/page.tsx',
    `${F}/home`,
    `${F}/demo`,
    `${F}/install`,
    `${F}/pricing`,
    'src/constants/faq.ts',
    'src/constants/install.ts',
    'src/constants/demo.ts',
    'src/components/common/faq.tsx',
    'src/components/common/final-cta.tsx',
  ],
  [ROUTES.HOW_IT_WORKS]: [
    'src/app/how-it-works',
    `${F}/content/how-it-works-content.tsx`,
    'src/constants/content.ts',
  ],
  [ROUTES.PRICING]: [
    'src/app/pricing',
    `${F}/content/pricing-content.tsx`,
    `${F}/pricing`,
    'src/constants/content.ts',
  ],
  [ROUTES.YOUR_DATA]: [
    'src/app/your-data',
    `${F}/content/your-data-content.tsx`,
  ],
  [ROUTES.ABOUT]: ['src/app/about', `${F}/content/about-content.tsx`],
  [ROUTES.CONTACT]: [
    'src/app/contact',
    `${F}/content/contact-content.tsx`,
    `${F}/contact`,
    'src/constants/contact.ts',
  ],
  [ROUTES.PRIVACY]: [
    'src/app/privacy',
    `${F}/content/privacy-content.tsx`,
    `${F}/legal/privacy-policy.tsx`,
    `${F}/legal/privacy-collection.tsx`,
    `${F}/legal/privacy-google-data.tsx`,
    `${F}/legal/privacy-providers.tsx`,
    `${F}/legal/privacy-rights.tsx`,
  ],
  [ROUTES.TERMS]: [
    'src/app/terms',
    `${F}/content/terms-content.tsx`,
    `${F}/legal/terms-of-service.tsx`,
  ],
  [ROUTES.DATA_DELETION]: [
    'src/app/data-deletion',
    `${F}/content/data-deletion-content.tsx`,
  ],
};

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((path) => ({
    url: `${SITE_ORIGIN}${path === ROUTES.HOME ? '' : path}`,
    lastModified: lastModified(CONTENT_SOURCES[path] ?? []),
    changeFrequency: 'monthly',
    priority: path === ROUTES.HOME ? 1 : 0.7,
  }));
}
