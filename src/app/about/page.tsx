import { ContentPage, AboutContent } from '@/components/features/content';
import { PAGES } from '@/constants/pages';
import { ROUTES } from '@/constants/routes';
import { getContentMetadata } from '@/lib/metadata';

const page = PAGES['about'];

export const metadata = getContentMetadata(page, ROUTES.ABOUT);

export default function AboutPage() {
  return (
    <ContentPage page={page}>
      <AboutContent />
    </ContentPage>
  );
}
