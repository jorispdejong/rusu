import type { Metadata } from 'next';

import { Install } from '@/install/install';
import { INSTALL_ROUTE, SITE_NAME } from '@/shell/site';

const DESCRIPTION = 'Rusu is made for agents. Ask yours to add it to your project.';

export const metadata: Metadata = {
  title: 'Install',
  description: DESCRIPTION,
  alternates: { canonical: INSTALL_ROUTE },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `Install ${SITE_NAME}`,
    description: DESCRIPTION,
    url: INSTALL_ROUTE,
  },
};

export default function InstallPage() {
  return <Install />;
}
