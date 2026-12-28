import type { SheetLine } from '@/figure/drawings/sheet';
import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'Owned by the project. typescript-react.md stands in the Rusu library and in the conventions of the project, with the same text. Agent e41b fits a rule of the project’s copy to this project: class names go through cn() in lib/ui. Later the template in the library changes, in a newer version of Rusu: no useMemo and no useCallback. The project keeps no record of the template, so the change never reaches it. The project keeps its own text.';

export const SUMMARY =
  'a template that is taken is the project’s own text, and a later change to the template never reaches it';

export const STEPS: FigureStep[] = [
  { text: 'the template and the project’s copy hold the same text' },
  { agent: 'e41b', text: 'fits a rule of the project’s copy to this project' },
  {
    text: 'the template changes in a newer version of Rusu, and the project, with no record of it, keeps its own text',
  },
];

const SAME_STEP = 1;
const FIT_STEP = 2;
export const CHANGE_STEP = 3;
export const ALL_STEPS = [SAME_STEP, FIT_STEP, CHANGE_STEP];

const STATE_RULE = 'Shared state lives in Zustand stores.';
const HOOK_RULE = 'No useMemo.';
const HOOK_RULE_LATER = 'No useMemo and no useCallback.';
const CLASS_RULE = 'Class names go through cn().';
const CLASS_RULE_HERE = 'Class names go through cn() in lib/ui.';
export const FITTED_LINE = 2;

export const OWN_LINES: SheetLine[] = [
  { text: STATE_RULE },
  { text: HOOK_RULE },
  { text: CLASS_RULE_HERE, change: { step: FIT_STEP, before: { text: CLASS_RULE } } },
];

export const TEMPLATE_LINES: SheetLine[] = [
  { text: STATE_RULE },
  { text: HOOK_RULE_LATER, change: { step: CHANGE_STEP, before: { text: HOOK_RULE } } },
  { text: CLASS_RULE },
];
