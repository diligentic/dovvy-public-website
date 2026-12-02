import type { MetadataRoute } from 'next';
import { PUBLIC_ROUTES, ROUTES, SITE_ORIGIN } from '@/constants/routes';
export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((path) => ({
    url: `${SITE_ORIGIN}${path === ROUTES.HOME ? '' : path}`,
    changeFrequency: 'monthly',
    priority: path === ROUTES.HOME ? 1 : 0.7,
  }));
}
