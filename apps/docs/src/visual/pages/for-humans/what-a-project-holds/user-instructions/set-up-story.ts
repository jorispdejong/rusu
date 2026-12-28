import type { SheetLine } from '@/figure/drawings/sheet';
import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'Set up once. User B clones the project. The Rusu engine and the project instructions come along, and USER.md does not, because git ignores it. Agent e41b works for user B and runs a rusu command. Its output ends with a notice: this user is not set up yet, run rusu init before any other work. The agent runs rusu init, which installs the git hook and says to read SET_UP_USER.md. The agent reads that guide, and first tells user B what the project is, from PROJECT.md. It finds what the project needs from each user, a test user. It offers the parts of the setup in one question: how user B wants to work with the agent, their machine, and what the project needs from them. Every part can be skipped, and user B skips their machine. The agent says what it will write, and writes it once user B agrees: the test user of user B, and USER.md last. From then on every session reads USER.md, and the command reports nothing more.';

export const SUMMARY =
  'a user without USER.md is reported by the command, and set up once through rusu init and SET_UP_USER.md';

export const STEPS: FigureStep[] = [
  { text: 'user B clones the project, and USER.md does not come along, because git ignores it' },
  { agent: 'e41b', text: 'runs a command, and its output ends with: this user is not set up yet' },
  { agent: 'e41b', text: 'runs rusu init, which installs the git hook and says to read SET_UP_USER.md' },
  { agent: 'e41b', text: 'reads SET_UP_USER.md, and first tells user B what the project is' },
  { agent: 'e41b', text: 'finds what the project needs from each user, a test user' },
  { agent: 'e41b', text: 'offers the parts in one question, and every part can be skipped' },
  { text: 'user B skips their machine' },
  { agent: 'e41b', text: 'says what it will write, and writes it once user B agrees, USER.md last' },
  { text: 'every session reads USER.md from now on, and the command reports nothing more' },
];

export const CLONE_STEP = 1;
export const NOTICE_STEP = 2;
export const INIT_STEP = 3;
export const ASK_STEP = 6;
const PICK_STEP = 7;
export const WRITE_STEP = 8;
export const DONE_STEP = 9;

export const FIND = 'rusu plans find refunds';
export const INIT = 'rusu init';
const FOUND = 'payments/refunds.md';

export const NOTICE_LINES: SheetLine[] = [
  { kind: 'mono', text: FOUND },
  { kind: 'rule', text: 'this user is not set up yet: run rusu init before any other work' },
];

export const INIT_LINES: SheetLine[] = [
  { kind: 'mono', text: 'installed the git hook' },
  { kind: 'rule', text: 'this user is not set up yet: read SET_UP_USER.md and follow it' },
];

export const DONE_LINES: SheetLine[] = [{ kind: 'mono', text: FOUND }];

const picked = (text: string, state: 'holds' | 'struck'): SheetLine => ({
  text,
  state,
  change: { step: PICK_STEP, before: { text } },
});

export const QUESTION_LINES: SheetLine[] = [
  picked('how you work with me', 'holds'),
  picked('your machine', 'struck'),
  picked('what the project needs from you', 'holds'),
];
