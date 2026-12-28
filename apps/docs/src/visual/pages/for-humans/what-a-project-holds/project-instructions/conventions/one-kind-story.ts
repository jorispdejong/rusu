import type { SheetLine } from '@/figure/drawings/sheet';
import type { FigureStep } from '@/figure/frame/step-rail';
import { CONVENTIONS_HEADING, ISSUES_LINK, TESTING_LINK } from '@/visual/pages/for-humans/convention-lines';

export const LABEL =
  'One kind of work. Under the heading Conventions, PROJECT.md holds one line per convention, and each line names the moment to read it: when testing a flow, read testing.md, and when tracking work, read issues.md. The first line leads to testing.md, one file in the folder of conventions. It holds the rules of one kind of work, testing: a flow gets an end-to-end test, and tests run on a fresh database. The second line leads to issues.md, which holds how work is tracked: work is tracked in linear.app, and an issue links its plan. linear.app is a tool outside the project, and the convention needs it. Agent a7f2 is about to test the sign-in flow, so the moment of the first line has come, and it reads testing.md. issues.md stays closed. After it, agent after agent with the same work does the same.';

export const SUMMARY =
  'a convention holds the rules of one kind of work, and its line in PROJECT.md names when to read it';

export const STEPS: FigureStep[] = [
  { text: 'under Conventions, PROJECT.md holds one line per convention, naming the moment to read it' },
  { text: 'the line leads to testing.md, which holds the rules of one kind of work' },
  { text: 'issues.md holds how work is tracked, and needs linear.app, a tool outside the project' },
  { agent: 'a7f2', text: 'is about to test the sign-in flow, so the moment of testing.md has come' },
  { agent: 'a7f2', text: 'reads testing.md, and issues.md stays closed' },
];

export const LINES_STEP = 1;
export const TESTING_STEP = 2;
export const ISSUES_STEP = 3;
export const MOMENT_STEP = 4;
export const READ_STEP = 5;

export const MANUAL_LINES: SheetLine[] = [CONVENTIONS_HEADING, TESTING_LINK, ISSUES_LINK];

export const TESTING_LINE = 1;
export const ISSUES_LINE = 2;

export const TESTING_RULES: SheetLine[] = [
  { text: 'a flow gets an end-to-end test' },
  { text: 'tests run on a fresh database' },
];

export const ISSUES_RULES: SheetLine[] = [
  { text: 'work is tracked in linear.app' },
  { text: 'an issue links its plan' },
];

export const MOMENT_LINES: SheetLine[] = [{ text: 'test the sign-in flow' }];

export const TOOL = 'linear.app';
