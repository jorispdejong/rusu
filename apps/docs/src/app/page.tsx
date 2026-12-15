import type { Metadata } from 'next';

import { FirstPage } from '@/first-page/first-page';
import { addressMetadata } from '@/shell/address-metadata';
import { PageFade } from '@/shell/page-fade';

export const metadata: Metadata = addressMetadata('/');

export default function HomePage() {
  return (
    <PageFade>
      <FirstPage />
    </PageFade>
  );
}
