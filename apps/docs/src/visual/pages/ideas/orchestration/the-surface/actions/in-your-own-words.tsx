import { Breakdown } from '@/visual/pages/ideas/orchestration/the-surface/calendar/examples/breakdown';
import {
  type Example,
  forAgent,
  forYou,
  notThere,
} from '@/visual/pages/ideas/orchestration/the-surface/calendar/examples/example';

const ITEM = 'Book the movers';

const EXAMPLES: Example[] = [
  {
    says: ['Done, they come on 22 March'],
    shows: 'the action ends, and an agent plans what you said',
    entries: [notThere(ITEM, 'ended, and kept'), forYou('Movers', 'event, 22 March')],
  },
  {
    says: ['Ask me again on Monday'],
    shows: 'it leaves your list and comes back on Monday',
    entries: [notThere(ITEM, 'leaves your list'), forYou(ITEM, 'reminder, Monday')],
    isChain: true,
  },
  {
    says: ['Find me three offers first'],
    shows: 'an agent takes its turn, and then it is yours again',
    entries: [forAgent('Find three offers', 'its turn now'), forYou(ITEM, 'back, with three offers')],
    isChain: true,
  },
  {
    says: ['Never mind, we move ourselves'],
    shows: 'the action ends, and the project knows why',
    entries: [notThere(ITEM, 'ended, and kept'), forAgent('Change the plan', 'in move-abroad/')],
  },
];

export const InYourOwnWords = () => (
  <Breakdown
    title='In your own words'
    summary='you write what you want, and an agent works out the rest'
    examples={EXAMPLES}
  />
);
