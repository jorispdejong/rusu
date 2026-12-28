import { Breakdown } from '@/visual/pages/ideas/orchestration/the-surface/breakdown';
import { type Example, forYou, notThere } from '@/visual/pages/ideas/orchestration/the-surface/example';

const EXAMPLES: Example[] = [
  {
    says: ['No yoga this Monday'],
    shows: 'one time is cancelled, and the rest stays',
    entries: [forYou('Yoga', 'event, every week'), notThere('This Monday', 'cancelled')],
  },
  {
    says: ['The dentist is on Friday instead'],
    shows: 'the event moves, and its reminder moves with it',
    entries: [forYou('Dentist', 'event, now on Friday'), forYou('Dentist tomorrow', 'reminder, now on Thursday')],
  },
  {
    says: ['From June the rent is due', 'on the 5th'],
    shows: 'the old reminder ends, and a new one starts',
    entries: [
      notThere('Pay the rent', 'on the 1st, ends in May'),
      forYou('Pay the rent', 'on the 5th, starts in June'),
    ],
    isChain: true,
  },
  {
    says: ['Not now, remind me on Friday'],
    shows: 'the item leaves Actions and comes back on Friday',
    entries: [notThere('Book the dentist', 'leaves Actions'), forYou('Book the dentist', 'reminder, Friday')],
    isChain: true,
  },
];

export const SomethingChanges = () => (
  <Breakdown
    title='When something changes'
    summary='a change is made to one time, or the old entry ends'
    examples={EXAMPLES}
  />
);
