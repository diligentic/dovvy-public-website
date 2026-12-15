import type { Metadata } from 'next';
import type { PageDetails } from '@/constants/pages';
import { ROUTES } from '@/constants/routes';

export function getContentMetadata(page: PageDetails, path: string): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'Dovvy',
      locale: 'en_CA',
      title: `${page.title} | Dovvy`,
      description: page.description,
      url: path,
      images: [ROUTES.OPEN_GRAPH_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${page.title} | Dovvy`,
      description: page.description,
      images: [ROUTES.OPEN_GRAPH_IMAGE],
    },
  };
}
