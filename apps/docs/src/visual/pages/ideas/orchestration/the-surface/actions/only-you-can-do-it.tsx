import type { FigureStep } from '@/figure/frame/step-rail';
import { type Item, ItemCards } from '@/visual/pages/ideas/orchestration/the-surface/item-cards';

const LABEL =
  'Only you can do it. Three actions. Sign the lease comes from move-abroad, with deadline 12 March, and an agent cannot do it. Pay the movers comes from move-abroad too, with deadline 20 March, and an agent should not do it, because it is your money. Collect the passport comes from the one-offs, and only you can go. Each has a button Done and a field in which you can write something else.';

const SUMMARY = 'what an agent cannot or should not do';

const STEPS: FigureStep[] = [
  { text: 'an agent cannot sign for you' },
  { text: 'it should not spend your money' },
  { text: 'and it cannot go there for you' },
];

const ITEMS: Item[] = [
  { name: 'Sign the lease', note: 'move-abroad/, deadline 12 March', presses: ['Done'] },
  { name: 'Pay the movers', note: 'move-abroad/, deadline 20 March', presses: ['Done'] },
  { name: 'Collect the passport', note: 'one-offs/', presses: ['Done'] },
];

export const OnlyYouCanDoIt = () => <ItemCards label={LABEL} summary={SUMMARY} steps={STEPS} items={ITEMS} />;
