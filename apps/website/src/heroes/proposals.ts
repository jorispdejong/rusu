export interface Proposal {
  slug: string;
  name: string;
  label?: string;
  idea: string;
}

export const PROPOSALS_ROUTE = '/heroes';

export const PROPOSALS: Proposal[] = [
  {
    slug: 'story',
    name: 'Agents shape the living mark',
    label: 'The merged story',
    idea: 'The mark hovers beside the headline and agents build it. It starts as two bare rings, and every agent that works on it leaves it richer, past the Rusu mark and on to a full bloom.',
  },
  {
    slug: 'living-mark',
    name: 'The living mark',
    idea: 'The mark hovers beside the headline and never holds one shape. It starts as the Rusu mark and wanders at random through shapes, colours and drawings.',
  },
  {
    slug: 'agents',
    name: 'Agents come and go',
    idea: 'The same build-up with the mark in the middle of the page, between the headline and the prompt.',
  },
  {
    slug: 'garden',
    name: 'Every init grows a project',
    idea: 'Projects keep sprouting around the headline, each with a mark of its own. A click anywhere runs rusu init right there.',
  },
  {
    slug: 'tunnel',
    name: 'Projects all the way down',
    idea: 'An endless flight through marks nested inside marks, leaning toward the pointer.',
  },
];

export const routeOf = (proposal: Proposal): string => `${PROPOSALS_ROUTE}/${proposal.slug}`;
