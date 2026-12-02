import { ContentPage, PrivacyContent } from '@/components/features/content';
import { PAGES } from '@/constants/pages';
import { ROUTES } from '@/constants/routes';
import { getContentMetadata } from '@/lib/metadata';

const page = PAGES['privacy'];

export const metadata = getContentMetadata(page, ROUTES.PRIVACY);

export default function PrivacyPage() {
  return (
    <ContentPage page={page} showCTA={false}>
      <PrivacyContent />
    </ContentPage>
  );
}
