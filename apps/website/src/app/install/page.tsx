import type { Metadata } from 'next';

import { Install } from '@/install/install';

export const metadata: Metadata = { title: 'Install' };

export default function InstallPage() {
  return <Install />;
}
