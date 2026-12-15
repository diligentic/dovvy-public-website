import { ContentPage, PricingContent } from '@/components/features/content';
import { JsonLd } from '@/components/common';
import { PRICE_FAQ } from '@/constants/content';
import { faqSchema, softwareSchema } from '@/lib/structured-data';
import { PAGES } from '@/constants/pages';
import { ROUTES } from '@/constants/routes';
import { getContentMetadata } from '@/lib/metadata';

const page = PAGES['pricing'];

export const metadata = getContentMetadata(page, ROUTES.PRICING);

export default function PricingPage() {
  return (
    <ContentPage page={page} containerClassName="pricing-container">
      <JsonLd data={softwareSchema} />
      <JsonLd data={faqSchema(PRICE_FAQ)} />
      <PricingContent />
    </ContentPage>
  );
}
