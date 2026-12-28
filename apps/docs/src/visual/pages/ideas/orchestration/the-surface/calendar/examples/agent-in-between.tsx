import { Breakdown } from '@/visual/pages/ideas/orchestration/the-surface/breakdown';
import { type Example, forAgent, forYou } from '@/visual/pages/ideas/orchestration/the-surface/example';

const EXAMPLES: Example[] = [
  {
    says: ['A haircut every 6 weeks'],
    shows: 'when you press Done, an agent puts in the next one',
    entries: [
      forYou('Get a haircut', 'reminder, until you are done'),
      forYou('Get a haircut', 'reminder, 6 weeks later'),
    ],
    isChain: true,
  },
  {
    says: ['Every day for 2 weeks,', 'every 6 months'],
    shows: 'an agent starts the two weeks for you',
    entries: [
      forAgent('Start the 2 weeks', 'reminder, every 6 months'),
      forYou('Do it today', 'reminder, daily for 2 weeks'),
    ],
    isChain: true,
  },
  {
    says: ['Service the car after a year', 'or 15,000 km'],
    shows: 'an agent looks at the mileage and moves your reminder',
    entries: [
      forAgent('Look at the mileage', 'reminder, every month'),
      forYou('Service the car', 'reminder, a year or sooner'),
    ],
    isChain: true,
  },
  {
    says: ['Ask the landlord again if there', 'is no answer in 3 days'],
    shows: 'an agent looks for an answer and asks again',
    entries: [
      forAgent('Is there an answer?', 'reminder, in 3 days'),
      forAgent('Is there one now?', 'reminder, 3 days later'),
    ],
    isChain: true,
  },
  {
    says: ['Tell me when the tickets', 'are on sale'],
    shows: 'an agent looks every day, until it can tell you',
    entries: [forAgent('Look for the tickets', 'reminder, every day'), forYou('In Actions', 'once they are on sale')],
    isChain: true,
  },
];

export const AgentInBetween = () => (
  <Breakdown
    title='With an agent in between'
    summary='an agent looks first, and then puts in a plain reminder'
    examples={EXAMPLES}
  />
);
