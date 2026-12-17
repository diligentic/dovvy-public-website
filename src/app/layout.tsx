import { ROUTES, SITE_ORIGIN } from '@/constants/routes';
import type { Metadata } from 'next';
import { Header, Footer, JsonLd } from '@/components/common';
import { organizationSchema } from '@/lib/structured-data';
import './globals.css';
import './design.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: 'Business Card Scanner & Follow-Up Drafts | Dovvy',
    template: '%s | Dovvy',
  },
  description:
    'Scan business cards, review the details, and let AI draft your follow-up for you to edit and send. Save contacts, sync to Google Sheets, or export to CSV and Excel.',
  icons: {
    icon: [
      {
        url: '/branding/favicon-16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        url: '/branding/favicon-32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/branding/favicon-48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        url: '/branding/dovvy-favicon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    shortcut: '/favicon.ico',
    apple: {
      url: '/branding/favicon-180.png',
      sizes: '180x180',
      type: 'image/png',
    },
  },
  alternates: {
    canonical: ROUTES.HOME,
  },
  openGraph: {
    type: 'website',
    siteName: 'Dovvy',
    title: 'Business Card Scanner & Follow-Up Drafts | Dovvy',
    description:
      'Scan business cards, save contacts, and get follow-up drafts you review and send.',
    locale: 'en_CA',
    images: [ROUTES.OPEN_GRAPH_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Business Card Scanner & Follow-Up Drafts | Dovvy',
    description:
      'Scan business cards, save contacts, and get follow-up drafts you review and send.',
    images: [ROUTES.OPEN_GRAPH_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { 'max-snippet': -1, 'max-image-preview': 'large' },
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <JsonLd data={organizationSchema} />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
