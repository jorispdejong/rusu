import { Breakdown } from '@/visual/pages/ideas/orchestration/the-surface/breakdown';
import { type Example, forAgent, forYou, toKnow } from '@/visual/pages/ideas/orchestration/the-surface/example';

const EXAMPLES: Example[] = [
  {
    says: ['Pay the rent on the 1st'],
    shows: 'a reminder can repeat',
    entries: [forYou('Pay the rent', 'reminder, every month')],
  },
  {
    says: ['Put the bins out', 'every other Tuesday'],
    shows: 'each time, the item gets its own deadline',
    entries: [forYou('Put the bins out', 'reminder, every 2 weeks'), forYou('In Actions', 'deadline that Tuesday')],
    isChain: true,
  },
  {
    says: ['Antibiotics at 8:00 and 20:00,', 'for 7 days'],
    shows: 'a repetition can have a last day',
    entries: [forYou('Take antibiotics', 'reminder, twice a day, 7 days')],
  },
  {
    says: ['Yoga on Monday at 19:00'],
    shows: 'an event can repeat too',
    entries: [forYou('Yoga', 'event, every week')],
  },
  {
    says: ["Sam's birthday,", 'and buy a present'],
    shows: 'the birthday is good to know, and the present is for you',
    entries: [
      toKnow("Sam's birthday", 'event, yearly, blocks nothing'),
      forYou('Buy a present', 'reminder, a week before'),
    ],
  },
  {
    says: ['Check the orders every morning'],
    shows: 'what an agent can do is for an agent',
    entries: [forAgent('Check the orders', 'reminder, every day at 8:00')],
  },
];

export const OnARepetition = () => (
  <Breakdown title='On a repetition' summary='a reminder and an event can both repeat' examples={EXAMPLES} />
);
