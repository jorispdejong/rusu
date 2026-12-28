import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'Bound through coverage. Everything but the history stands inside the project. On the left stand the plan files refunds.md and account.md, with a README.md, in the plan folders. On the right stand the code files of the project: refunds.ts, rules.ts and account.ts. The history runs under the project. Between plans and code lies coverage.json, and coverage is the links it holds. refunds.md is linked to its own code files, refunds.ts and rules.ts. account.md is linked to its own file, account.ts. Each link carries a stamp, the commit at which plan and file last agreed, and that commit appears on the history with a line from the stamp to it, so the binding is held in git. The links of refunds.md are stamped at a0ac, and the link of account.md at 7b2e. The README is linked to nothing, because only a plan file is bound to code. Agent a7f2 writes the links with the command rusu coverage add, never by hand.';

export const SUMMARY = 'coverage links each plan file to its own code files, and each link is stamped with a commit';

export const STEPS: FigureStep[] = [
  { text: 'plan files on the left, code files on the right, the history below' },
  { text: 'between them lies coverage.json' },
  { text: 'it links refunds.md to its code files: refunds.ts and rules.ts' },
  { text: 'and account.md to its own file: account.ts' },
  { text: 'each link carries a stamp: the commit where plan and file last agreed' },
  { text: 'a README is linked to nothing: only a plan file is bound to code' },
  { agent: 'a7f2', text: 'writes the links with a command, never by hand' },
];

export const GROUND_STEP = 1;
export const BAND_STEP = 2;
export const REFUNDS_STEP = 3;
export const ACCOUNT_STEP = 4;
export const STAMP_STEP = 5;
export const README_STEP = 6;
export const COMMAND_STEP = 7;
