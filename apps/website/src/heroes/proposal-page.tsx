import type { ReactNode } from 'react';

import { AgentsHero } from '@/heroes/agents/agents-hero';
import { GardenHero } from '@/heroes/garden/garden-hero';
import { MorphHero } from '@/heroes/morph/morph-hero';
import { ProposalSwitch } from '@/heroes/proposal-switch';
import { StoryHero } from '@/heroes/story/story-hero';
import { TunnelHero } from '@/heroes/tunnel/tunnel-hero';
import { ProjectHolds } from '@/home/project-holds';

const HEROES: Record<string, ReactNode> = {
  story: <StoryHero />,
  'living-mark': <MorphHero />,
  agents: <AgentsHero />,
  garden: <GardenHero />,
  tunnel: <TunnelHero />,
};

interface ProposalPageProps {
  slug: string;
}

export const ProposalPage = ({ slug }: ProposalPageProps) => (
  <main className='flex-1'>
    {HEROES[slug]}
    <ProjectHolds />
    <ProposalSwitch />
  </main>
);
