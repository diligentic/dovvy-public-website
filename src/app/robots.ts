import type { MetadataRoute } from 'next';
import { ROUTES, SITE_ORIGIN } from '@/constants/routes';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ROUTES.HOME,
      disallow: ROUTES.API_PREFIX,
    },
    sitemap: `${SITE_ORIGIN}${ROUTES.SITEMAP}`,
  };
}
