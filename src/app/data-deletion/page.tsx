import {
  ContentPage,
  DataDeletionContent,
} from '@/components/features/content';
import { PAGES } from '@/constants/pages';
import { ROUTES } from '@/constants/routes';
import { getContentMetadata } from '@/lib/metadata';

const page = PAGES['data-deletion'];

export const metadata = getContentMetadata(page, ROUTES.DATA_DELETION);

export default function DataDeletionPage() {
  return (
    <ContentPage page={page} showCTA={false}>
      <DataDeletionContent />
    </ContentPage>
  );
}
