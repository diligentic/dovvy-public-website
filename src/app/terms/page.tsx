import { ContentPage, TermsContent } from '@/components/features/content';
import { PAGES } from '@/constants/pages';
import { ROUTES } from '@/constants/routes';
import { getContentMetadata } from '@/lib/metadata';

const page = PAGES['terms'];

export const metadata = getContentMetadata(page, ROUTES.TERMS);

export default function TermsPage() {
  return (
    <ContentPage page={page} showCTA={false}>
      <TermsContent />
    </ContentPage>
  );
}
