import type { SheetLine } from '@/figure/drawings/sheet';
import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'Memory. The plan folder payments is open beside the tree of plans, with its README.md, its plan refunds.md, which says refunds go to store credit, and an empty MEMORY.md. Beside it stands everything the work on refunds left behind: refunds go to store credit, store credit shipped in May, the plan was split in two, all the tests pass, it took three sessions. Four of these are struck, because they would trip up no one, and they are written nowhere. One stays and goes into MEMORY.md as an entry: refunds go to store credit, why, because a card refund costs a fee, and the mistake it stops, a fix back to the card. An agent comes to send refunds back to the card. It reads MEMORY.md first, its idea is struck, and refunds.md keeps its check. Agent after agent reads the one entry before it works.';

export const SUMMARY = 'the memory keeps only what would trip up the next agent';

export const STEPS: FigureStep[] = [
  { text: 'payments/ beside the tree, with refunds.md and an empty MEMORY.md' },
  { text: 'everything the work on refunds left behind' },
  { text: 'most of it would trip up no one, so it is written nowhere' },
  { text: 'one note would, so it goes in MEMORY.md, with why and what it stops' },
  { agent: 'e41b', text: 'came to send refunds back to the card' },
  { agent: 'e41b', text: 'read MEMORY.md first' },
  { agent: 'e41b', text: 'left refunds as they are, on purpose' },
];

export const FOLDER_STEP = 1;
export const LEFT_STEP = 2;
export const BAR_STEP = 3;
export const ENTRY_STEP = 4;
export const FIX_STEP = 5;
export const READ_STEP = 6;
export const KEPT_STEP = 7;

export const PLAN_LINE = 'refunds go to store credit';
export const FIX = 'send them back to the card?';

const struck = (text: string): SheetLine => ({ text, state: 'struck', change: { step: BAR_STEP, before: { text } } });

export const LEFT_BEHIND: SheetLine[] = [
  { text: PLAN_LINE, kind: 'name', state: 'holds', change: { step: BAR_STEP, before: { text: PLAN_LINE } } },
  struck('store credit shipped in May'),
  struck('the plan was split in two'),
  struck('all the tests pass'),
  struck('it took three sessions'),
  { text: 'these would trip up no one', kind: 'name', steps: [BAR_STEP] },
];
