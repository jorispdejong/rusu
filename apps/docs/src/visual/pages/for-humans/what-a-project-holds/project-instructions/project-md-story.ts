import type { SheetLine } from '@/figure/drawings/sheet';
import type { FigureStep } from '@/figure/frame/step-rail';
import { ISSUES_LINK, TESTING_LINK } from '@/visual/pages/for-humans/convention-lines';

export const LABEL =
  'What PROJECT.md holds. Under it stands the Rusu engine, with recursive planning and self-maintenance, the same in every project. PROJECT.md is the project’s own. It is committed, so it holds for every user. PROJECT.md opens with one sentence that says what the project is, a shop with a website and payments, and a link to the root plan, plans/README.md, which stands in the plan folders. A link to the runbook, SET_UP_THIS_PROJECT.md, follows. The runbook is the project’s own, and it sets up the project on a fresh clone. Then come sections the project chooses for itself, such as Git, where work is committed on main. Two sections are named by the engine. Checks holds how the project checks its work. Conventions holds one line per convention, and each line names the moment to read one file in the folder of conventions: when testing a flow, read testing.md, and when tracking work, read issues.md. Agent a7f2 arrives and reads PROJECT.md from top to bottom, as every session does, and after it agent after agent does the same.';

export const SUMMARY =
  'PROJECT.md says what the project is, how it works, how it is checked and when to read each convention';

export const STEPS: FigureStep[] = [
  { text: 'the engine is the same in every project, and PROJECT.md is the project’s own, committed for every user' },
  { text: 'PROJECT.md opens with what the project is, and a link to its root plan' },
  { text: 'then a link to the runbook, which takes a fresh clone to a project ready to work on' },
  { text: 'then come sections of the project’s own, such as how it uses git' },
  { text: 'Checks, a section the engine names: how the project checks its work' },
  { text: 'Conventions, a section the engine names: one line per convention, naming the moment to read it' },
  { agent: 'a7f2', text: 'arrives and reads PROJECT.md from top to bottom, as every session does' },
];

export const ENGINE_STEP = 1;
export const OPENING_STEP = 2;
export const RUNBOOK_STEP = 3;
export const OWN_STEP = 4;
export const CHECKS_STEP = 5;
export const CONVENTIONS_STEP = 6;

export const LINES: SheetLine[] = [
  { kind: 'quote', text: 'A shop, with a website and payments.', steps: [OPENING_STEP] },
  { kind: 'link', text: 'plans/README.md', steps: [OPENING_STEP] },
  { kind: 'link', text: 'docs/SET_UP_THIS_PROJECT.md', steps: [RUNBOOK_STEP] },
  { kind: 'name', text: 'Git', steps: [OWN_STEP] },
  { text: 'work is committed on main', steps: [OWN_STEP] },
  { kind: 'name', text: 'Checks', steps: [CHECKS_STEP] },
  { text: 'bun run test, then bun run build', steps: [CHECKS_STEP] },
  { kind: 'name', text: 'Conventions', steps: [CONVENTIONS_STEP] },
  { ...TESTING_LINK, steps: [CONVENTIONS_STEP] },
  { ...ISSUES_LINK, steps: [CONVENTIONS_STEP] },
];

export const ROOT_LINK = 1;
export const RUNBOOK_LINK = 2;
export const OWN_HEADING = 3;
export const CHECKS_HEADING = 5;
export const CONVENTIONS_HEADING = 7;
export const CONVENTION_LINES = [8, 9];
