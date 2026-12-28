import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { ASSISTANT } from '@/visual/pages/ideas/orchestration/parts';

import { type Check, type DayEntry, DayGrid, type GridLayout, TALL_GRID, WIDE_GRID } from './day-grid';

const LABEL =
  'Catching up. The ledger was checked until the end of Monday. Then the machine sleeps from Tuesday to Thursday, and nothing is checked. On Friday it wakes. The agent does not write one entry for all of those days. It starts where the ledger was checked until and takes one day at a time: something in the shop on Tuesday, nothing on Wednesday, something in the shop on Thursday. Then Friday follows as always.';

const SUMMARY = 'after a sleep, the ledger goes on from where it was checked, one day at a time';

const STEPS: FigureStep[] = [
  { text: 'the ledger is checked until the end of Monday', agent: ASSISTANT },
  { text: 'the machine sleeps for three days' },
  { text: 'starts at Tuesday once the machine is awake', agent: ASSISTANT },
  { text: 'finds nothing on Wednesday, and leaves a gap', agent: ASSISTANT },
  { text: 'takes Thursday on its own too', agent: ASSISTANT },
  { text: 'is up to date again', agent: ASSISTANT },
];

const ENTRIES: DayEntry[] = [
  { day: 0, project: 0, text: 'logo drawn', step: 1 },
  { day: 0, project: 1, text: 'papers sent', step: 1 },
  { day: 1, project: 0, text: 'photos in', step: 3 },
  { day: 3, project: 0, text: 'prices set', step: 5 },
  { day: 4, project: 0, text: 'export fixed', step: 6 },
  { day: 4, project: 1, text: 'visa is in', step: 6 },
];

const CHECKS: Check[] = [
  { day: 0, step: 1 },
  { day: 1, step: 3 },
  { day: 2, step: 4 },
  { day: 3, step: 5 },
  { day: 4, step: 6 },
];

const ASLEEP = { days: [1, 2, 3], step: 2 };

const STOPS = [0, 0, 1, 2, 3, 4];

const compositionOf = (layout: GridLayout) => ({
  width: layout.width,
  height: layout.height,
  drawing: <DayGrid layout={layout} entries={ENTRIES} checks={CHECKS} asleep={ASLEEP} stepStops={STOPS} />,
});

export const CatchingUp = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={compositionOf(WIDE_GRID)}
    tall={compositionOf(TALL_GRID)}
    isNarrated={false}
  />
);
