import type { Metadata } from 'next';

import { Install } from '@/install/install';
import { INSTALL_ROUTE } from '@/shell/site';

export const metadata: Metadata = {
  title: 'Install',
  description: 'Rusu is made for agents. Ask yours to add it to your project.',
  alternates: { canonical: INSTALL_ROUTE },
};

export default function InstallPage() {
  return <Install />;
}
