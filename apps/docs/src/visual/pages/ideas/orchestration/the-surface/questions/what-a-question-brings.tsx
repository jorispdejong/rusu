import type { FigureStep } from '@/figure/frame/step-rail';
import { type Item, ItemCards } from '@/visual/pages/ideas/orchestration/the-surface/item-cards';

const LABEL =
  'What a question brings. Three questions. Keep the old orders? comes from the shop with answers to choose from: yes, which is recommended, or no. What is your budget? comes from move-abroad with nothing to choose from, so you write the answer. Is the holiday plan good? comes from the one-offs with the plan to look at, and you press Looks good. Where there is a button, you can write something else too.';

const SUMMARY = 'answers to choose from, something to look at, or neither';

const STEPS: FigureStep[] = [
  { text: 'with answers, you choose one' },
  { text: 'without answers, you write' },
  { text: 'with something to look at, you say what you think' },
];

const ITEMS: Item[] = [
  { name: 'Keep the old orders?', note: 'shop/', presses: ['Yes, recommended', 'No'] },
  { name: 'What is your budget?', note: 'move-abroad/', presses: [] },
  { name: 'Is the holiday plan good?', note: 'one-offs/', presses: ['Looks good'], shows: 'holiday-plan.md' },
];

export const WhatAQuestionBrings = () => <ItemCards label={LABEL} summary={SUMMARY} steps={STEPS} items={ITEMS} />;
