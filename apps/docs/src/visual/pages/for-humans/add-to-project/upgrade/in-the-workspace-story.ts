import type { SheetLine } from '@/figure/drawings/sheet';
import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'In the workspace. The workspace _rusu/.upgrade/ holds old/, the engine at version 2, new/, the engine at version 3, local/, the edited copy, and merged/, which starts as a copy of new/. Both diffs start at version 2: the source diff runs to version 3 and the project diff runs to the edited copy. Agent a7f2 reads both whole before the first edit, because one edit can bear on another file. It builds the merged engine in merged/: version 3, with the edit kept. An edit that holds beside version 3 is merged without asking. An edit that cannot hold beside version 3 is a conflict, and a7f2 asks the user one question: resolve automatically, or review each conflict. The user answers, and a7f2 resolves every conflict that way.';

export const SUMMARY = 'both diffs start at the old version, and a conflict goes to the user as one question';

export const STEPS: FigureStep[] = [
  { text: 'the workspace holds the old version, the new version, the edited copy and merged/' },
  { agent: 'a7f2', text: 'reads both diffs whole, each starting at version 2' },
  { agent: 'a7f2', text: 'builds the merged engine in merged/: version 3, with the edit kept' },
  { agent: 'a7f2', text: 'asks the user one question about every conflict' },
  { agent: 'a7f2', text: 'resolves the conflicts the way the user answered' },
];

export const OPEN_STEP = 1;
export const DIFFS_STEP = 2;
export const MERGE_STEP = 3;
export const ASK_STEP = 4;
const ANSWER_STEP = 5;

export const QUESTION: SheetLine[] = [
  {
    text: 'resolve automatically',
    kind: 'rule',
    state: 'holds',
    change: { step: ANSWER_STEP, before: { text: 'resolve automatically', kind: 'rule' } },
  },
  { text: 'review each conflict', kind: 'rule' },
];
