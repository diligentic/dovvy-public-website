import { ContentPage, YourDataContent } from '@/components/features/content';
import { PAGES } from '@/constants/pages';
import { ROUTES } from '@/constants/routes';
import { getContentMetadata } from '@/lib/metadata';

const page = PAGES['your-data'];

export const metadata = getContentMetadata(page, ROUTES.YOUR_DATA);

export default function YourDataPage() {
  return (
    <ContentPage page={page}>
      <YourDataContent />
    </ContentPage>
  );
}
