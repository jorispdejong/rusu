import type { Metadata } from 'next';

import { LostPage } from '@rusu/ui/not-found/lost-page';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFoundPage() {
  return <LostPage wayBack='Back to the home page' />;
}
