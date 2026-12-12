import type { Metadata } from 'next';

import { ProposalIndex } from '@/heroes/proposal-index';

export const metadata: Metadata = { title: 'Hero proposals', robots: { index: false } };

export default function ProposalsPage() {
  return <ProposalIndex />;
}
