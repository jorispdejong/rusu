import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ProposalPage } from '@/heroes/proposal-page';
import { PROPOSALS } from '@/heroes/proposals';

interface ProposalRouteProps {
  params: Promise<{ proposal: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => PROPOSALS.map(proposal => ({ proposal: proposal.slug }));

export const generateMetadata = async ({ params }: ProposalRouteProps): Promise<Metadata> => {
  const { proposal: slug } = await params;

  return { title: PROPOSALS.find(proposal => proposal.slug === slug)?.name, robots: { index: false } };
};

export default async function ProposalRoute({ params }: ProposalRouteProps) {
  const { proposal: slug } = await params;
  if (!PROPOSALS.some(proposal => proposal.slug === slug)) notFound();

  return <ProposalPage slug={slug} />;
}
