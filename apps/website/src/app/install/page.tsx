import type { Metadata } from 'next';

import { Install } from '@/install/install';
import { INSTALL_ROUTE } from '@/shell/site';

export const metadata: Metadata = {
  title: 'Install',
  description: 'Ask your agent to add Rusu to your project, or install it by hand with one command.',
  alternates: { canonical: INSTALL_ROUTE },
};

export default function InstallPage() {
  return <Install />;
}
