import type { SheetLine } from '@/figure/drawings/sheet';
import type { FigureStep } from '@/figure/frame/step-rail';
import { stepsFrom } from '@/figure/player/step-sequence';

import { CONVENTIONS_HEADING, ISSUES_LINK, TESTING_LINK } from './convention-lines';

export const LABEL =
  'A project has no convention until it needs one. A new project has none: the Conventions section of PROJECT.md says none yet, and the folder of conventions is empty. Agent a7f2 is about to write the first test, and no line of PROJECT.md names testing. It looks in the library of Rusu, outside the project, and a template for testing fits. It asks the user whether to take it, and the user says yes. It writes testing.md into the project, with the line when testing a flow, read testing.md. Later agent 3c9e is about to track work in linear.app, and no line names it. It looks in the library, and no template fits. It asks the user whether to research one, and the user says yes. It reads up on linear.app online, and writes issues.md into the project, with the line when tracking work, read issues.md. On a no, nothing is written.';

export const SUMMARY =
  'a convention comes in when a kind of work first needs one, from a template or from research, on a yes';

export const STEPS: FigureStep[] = [
  { text: 'a new project has no conventions: PROJECT.md says none yet, and the folder is empty' },
  { agent: 'a7f2', text: 'is about to write the first test, and no line of PROJECT.md names testing' },
  { agent: 'a7f2', text: 'looks in the library, and a template fits' },
  { agent: 'a7f2', text: 'asks the user whether to take it, and the user says yes' },
  { agent: 'a7f2', text: 'writes testing.md into the project, with its line in PROJECT.md' },
  { agent: '3c9e', text: 'is about to track work in linear.app, and no line names it' },
  { agent: '3c9e', text: 'looks in the library, and no template fits' },
  { agent: '3c9e', text: 'asks the user whether to research one, and the user says yes' },
  { agent: '3c9e', text: 'reads up on linear.app online' },
  { agent: '3c9e', text: 'writes issues.md into the project, with its line in PROJECT.md' },
];

export const FIRST_TEST_STEP = 2;
export const TEMPLATE_STEP = 3;
export const FIRST_YES_STEP = 4;
export const TESTING_STEP = 5;
export const TRACKING_STEP = 6;
export const NO_TEMPLATE_STEP = 7;
export const SECOND_YES_STEP = 8;
export const RESEARCH_STEP = 9;
export const ISSUES_STEP = 10;
export const LAST_STEP = STEPS.length;

export const MOMENT_LINES: SheetLine[] = [
  { text: 'track work in linear.app', change: { step: TRACKING_STEP, before: { text: 'write the first test' } } },
];

export const MANUAL_LINES: SheetLine[] = [
  CONVENTIONS_HEADING,
  {
    ...TESTING_LINK,
    change: { step: TESTING_STEP, before: { text: 'none yet', kind: 'note' } },
  },
  { ...ISSUES_LINK, steps: stepsFrom(ISSUES_STEP, LAST_STEP) },
];

export const TEMPLATES = ['testing.md', 'python.md', 'react.md'];
export const FITTING = 0;
export const NONE_NOTE = 'none for linear.app';
export const DOCS = 'linear.app docs';
export const TOOL = 'linear.app';
