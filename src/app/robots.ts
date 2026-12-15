import type { MetadataRoute } from 'next';
import { ROUTES, SITE_ORIGIN } from '@/constants/routes';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ROUTES.HOME,
        disallow: ROUTES.API_PREFIX,
      },
      {
        // AI search and assistant crawlers: allowed so Dovvy can be cited.
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-SearchBot',
          'Claude-User',
          'PerplexityBot',
          'Perplexity-User',
          'Google-Extended',
          'Applebot-Extended',
        ],
        allow: ROUTES.HOME,
        disallow: ROUTES.API_PREFIX,
      },
    ],
    sitemap: `${SITE_ORIGIN}${ROUTES.SITEMAP}`,
  };
}
