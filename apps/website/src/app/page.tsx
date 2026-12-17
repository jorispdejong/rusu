import type { Metadata } from 'next';

import { SiteName } from '@rusu/ui/site-name';
import { WEBSITE_URL } from '@rusu/utils/site-links';

import { Home } from '@/home/home';
import { SITE_NAME } from '@/shell/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <>
      <SiteName name={SITE_NAME} url={WEBSITE_URL} />
      <Home />
    </>
  );
}
