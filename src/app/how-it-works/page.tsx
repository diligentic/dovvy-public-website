import { ContentPage, HowItWorksContent } from '@/components/features/content';
import { PAGES } from '@/constants/pages';
import { ROUTES } from '@/constants/routes';
import { getContentMetadata } from '@/lib/metadata';

const page = PAGES['how-it-works'];

export const metadata = getContentMetadata(page, ROUTES.HOW_IT_WORKS);

export default function HowItWorksPage() {
  return (
    <ContentPage page={page} containerClassName="">
      <HowItWorksContent />
    </ContentPage>
  );
}
