import { ContentPage, ContactContent } from '@/components/features/content';
import { PAGES } from '@/constants/pages';
import { ROUTES } from '@/constants/routes';
import { getContentMetadata } from '@/lib/metadata';

const page = PAGES['contact'];

export const metadata = getContentMetadata(page, ROUTES.CONTACT);

export default function ContactPage() {
  return (
    <ContentPage page={page} containerClassName="">
      <ContactContent />
    </ContentPage>
  );
}
