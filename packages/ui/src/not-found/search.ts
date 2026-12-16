export const SCOUTS = ['a7f2', '3c9e', 'e41b'];

const FIRST_SEARCH = 404;

export interface Search {
  agents: number;
  headline: string;
  action: string;
  remarks: string[];
}

const SEARCHES: Omit<Search, 'agents'>[] = [
  {
    headline: 'agents looked. Nothing.',
    action: 'Search harder',
    remarks: [
      'looked behind the logo. nothing',
      'asked the footer. there is no footer',
      'read every plan twice. nothing',
      'looked under the sofa. nothing',
    ],
  },
  {
    headline: 'agents looked. Still nothing.',
    action: 'Search even harder',
    remarks: [
      'found a page. it was this one',
      'checked the other tab. nothing',
      'turned it off and on again. nothing',
      'is following another agent in a circle',
    ],
  },
  {
    headline: 'agents looked. Really nothing.',
    action: 'Send everyone',
    remarks: [
      'is questioning the mark. it keeps turning',
      'looked in _rusu/. it is in perfect order',
      'has opened a support ticket with itself',
      'found 1,615 other agents. no page',
    ],
  },
  {
    headline: 'agents looked. It is not here.',
    action: 'Call them off',
    remarks: [
      'would like to go home now',
      'wrote it down, so the next agent knows',
      'suggests the address was wrong all along',
      'shrugs',
    ],
  },
];

export const LAST_SEARCH = SEARCHES.length - 1;

export const agentsAt = (level: number): number => FIRST_SEARCH * 2 ** level;

export const searchAt = (level: number): Search => ({
  ...SEARCHES[level]!,
  agents: agentsAt(level),
});

export const nextLevel = (level: number): number => (level === LAST_SEARCH ? 0 : level + 1);

export const remarkAt = (level: number, turn: number, address: string): string => {
  const scout = SCOUTS[turn % SCOUTS.length]!;
  if (turn === 0) return `agent ${scout} looked at ${address}. nothing`;
  const { remarks } = SEARCHES[level]!;

  return `agent ${scout} ${remarks[(turn - 1) % remarks.length]!}`;
};
