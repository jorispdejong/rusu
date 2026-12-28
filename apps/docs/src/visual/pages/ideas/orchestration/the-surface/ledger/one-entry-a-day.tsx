import { ABSENT } from '@/figure/agent/route';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { ASSISTANT } from '@/visual/pages/ideas/orchestration/parts';

import { type Check, type DayEntry, DayGrid, type GridLayout, TALL_GRID, WIDE_GRID } from './day-grid';

const LABEL =
  'One entry for each day. Two projects, shop and move-abroad, stand against the days from Monday to Friday. An agent goes over one day after the other. On Monday and Tuesday something happened in both, so both get an entry. On Wednesday and Thursday nothing happened in move-abroad, so it gets no entry and shows a gap. On Friday both have an entry again. After each day a line marks until when the ledger was checked.';

const SUMMARY = 'one entry for each day on which something happened, and a gap for a quiet day';

const STEPS: FigureStep[] = [
  { text: 'two projects, and the days that pass' },
  { text: 'writes down what happened on Monday', agent: ASSISTANT },
  { text: 'goes on to Tuesday', agent: ASSISTANT },
  { text: 'finds nothing in move-abroad on Wednesday, and leaves a gap', agent: ASSISTANT },
  { text: 'finds nothing there on Thursday either', agent: ASSISTANT },
  { text: 'finds something in both on Friday', agent: ASSISTANT },
];

const ENTRIES: DayEntry[] = [
  { day: 0, project: 0, text: 'logo drawn', step: 2 },
  { day: 0, project: 1, text: 'papers sent', step: 2 },
  { day: 1, project: 0, text: 'photos in', step: 3 },
  { day: 1, project: 1, text: 'visa is in', step: 3 },
  { day: 2, project: 0, text: 'checkout', step: 4 },
  { day: 3, project: 0, text: 'prices set', step: 5 },
  { day: 4, project: 0, text: 'export fixed', step: 6 },
  { day: 4, project: 1, text: 'flat found', step: 6 },
];

const CHECKS: Check[] = [0, 1, 2, 3, 4].map(day => ({ day, step: day + 2 }));

const STOPS = [ABSENT, 0, 1, 2, 3, 4];

const compositionOf = (layout: GridLayout) => ({
  width: layout.width,
  height: layout.height,
  drawing: <DayGrid layout={layout} entries={ENTRIES} checks={CHECKS} stepStops={STOPS} />,
});

export const OneEntryADay = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={compositionOf(WIDE_GRID)}
    tall={compositionOf(TALL_GRID)}
    isNarrated={false}
  />
);
