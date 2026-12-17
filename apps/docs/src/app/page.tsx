import type { Metadata } from 'next';

import { SiteName } from '@rusu/ui/site-name';
import { DOCS_URL } from '@rusu/utils/site-links';

import { FirstPage } from '@/first-page/first-page';
import { addressMetadata } from '@/shell/address-metadata';
import { PageFade } from '@/shell/page-fade';
import { SITE_NAME } from '@/shell/site';

export const metadata: Metadata = addressMetadata('/');

export default function HomePage() {
  return (
    <>
      <SiteName name={SITE_NAME} url={DOCS_URL} />
      <PageFade>
        <FirstPage />
      </PageFade>
    </>
  );
}
