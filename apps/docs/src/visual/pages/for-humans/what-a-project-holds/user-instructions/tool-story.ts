import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'A tool only one user has. A convention of the project states two rules. With Paper, a page is designed there first. Without it, a page is designed in code. The convention is committed, so both rules hold for every user. Two users work on the project, user A and user B, each with a USER.md of their own, ignored by git. The USER.md of user A says that user A has Paper, and paper.design stands outside the project, tied to user A alone. The USER.md of user B says that user B has no Paper. Agent a7f2 works for user A. It reads the convention and the user instructions of user A, follows the first rule and designs in Paper. Agent e41b works for user B. It reads the same convention and the user instructions of user B, follows the second rule and designs in code. The project works for both.';

export const SUMMARY =
  'the convention says what holds with the tool and without it, and the USER.md of each user says whether they have it';

export const STEPS: FigureStep[] = [
  { text: 'a convention of the project says what holds with Paper, and what holds without it' },
  { text: 'two users work on the project, each with a USER.md of their own' },
  { text: 'user A has Paper, a tool outside the project, and their USER.md says so' },
  { text: 'user B has no Paper, and their USER.md says so' },
  { text: 'so another rule of the same convention holds for each user' },
  { agent: 'a7f2', text: 'works for user A, and reads the convention and the USER.md of user A' },
  { agent: 'a7f2', text: 'designs in Paper' },
  { agent: 'e41b', text: 'works for user B, reads the same convention, and designs in code' },
];

export const CONVENTION_STEP = 1;
export const USERS_STEP = 2;
export const TOOL_STEP = 3;
export const NO_TOOL_STEP = 4;
export const RULES_STEP = 5;

export const TOOL = 'paper.design';
