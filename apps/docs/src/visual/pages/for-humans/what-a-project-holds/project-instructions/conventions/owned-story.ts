import type { SheetLine } from '@/figure/drawings/sheet';
import type { FigureStep } from '@/figure/frame/step-rail';
import { CONVENTIONS_HEADING, ISSUES_LINK, TESTING_LINK } from '@/visual/pages/for-humans/convention-lines';

export const LABEL =
  'Owned by the project. The project holds testing.md, written from the template playwright.md of the library of Rusu, and issues.md, which says work is tracked in linear.app. Each has its line in PROJECT.md. Agent e41b changes the rule of testing.md from tests run on a fresh database to tests run on a seeded database, and the template in the library keeps its text. Later the template changes its rule to tests run in a fresh container, and testing.md keeps its own. The project owns the text, and the library plays no further part. Then the project stops tracking work in linear.app, so the kind of work of issues.md has left. e41b asks the user whether to remove issues.md, and the user says no, so it stays and nothing is written. In a later session agent 9b05 asks again, the user says yes, and issues.md is removed with its line in PROJECT.md.';

export const SUMMARY = 'the project owns the text of its conventions, and one whose work has left goes on a yes';

export const STEPS: FigureStep[] = [
  { text: 'the project holds testing.md, written from the template playwright.md, and issues.md' },
  { agent: 'e41b', text: 'changes a rule of testing.md, and the template keeps its text' },
  { text: 'the template changes in the library, and testing.md keeps its own' },
  { text: 'the project stops tracking work in linear.app' },
  { agent: 'e41b', text: 'asks whether to remove issues.md, and on a no nothing changes' },
  { agent: '9b05', text: 'asks again in a later session, and on a yes issues.md goes with its line' },
];

export const HOLDS_STEP = 1;
export const EDIT_STEP = 2;
export const TEMPLATE_STEP = 3;
export const LEFT_STEP = 4;
export const NO_STEP = 5;
export const YES_STEP = 6;
export const LAST_STEP = STEPS.length;

export const FRESH = 'tests run on a fresh database';
export const SEEDED = 'tests run on a seeded database';
export const CONTAINER = 'tests run in a fresh container';
const TRACKED = 'work is tracked in linear.app';
export const TOOL = 'linear.app';
export const TEMPLATE = 'playwright.md';

export const MANUAL_LINES: SheetLine[] = [
  CONVENTIONS_HEADING,
  TESTING_LINK,
  {
    ...ISSUES_LINK,
    state: 'struck',
    change: { step: YES_STEP, before: { text: ISSUES_LINK.text } },
  },
];

export const OPEN_RULE: SheetLine[] = [{ text: '' }];

export const ISSUES_RULES: SheetLine[] = [
  { text: TRACKED, state: 'struck', change: { step: YES_STEP, before: { text: TRACKED } } },
];

export const TESTING_LINE = 1;
export const ISSUES_LINE = 2;
