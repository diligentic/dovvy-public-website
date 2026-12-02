import { ContentPage, PricingContent } from '@/components/features/content';
import { PAGES } from '@/constants/pages';
import { ROUTES } from '@/constants/routes';
import { getContentMetadata } from '@/lib/metadata';

const page = PAGES['pricing'];

export const metadata = getContentMetadata(page, ROUTES.PRICING);

export default function PricingPage() {
  return (
    <ContentPage page={page} containerClassName="pricing-container">
      <PricingContent />
    </ContentPage>
  );
}
