import type { Metadata } from 'next';

import { FirstPage } from '@/first-page/first-page';
import { addressMetadata } from '@/shell/address-metadata';

export const metadata: Metadata = addressMetadata('/');

export default function HomePage() {
  return <FirstPage />;
}
