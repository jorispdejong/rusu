import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'Every change is flagged. The project holds its code files, sign-in.ts, account.ts and refunds.ts, on one side. On the other side, inside the project too, stand the plan folders with the plans sign-in.md, account.md and refunds.md. A boundary takes in all the code of the project, so no file is left out. Every file inside the boundary is bound to a plan, and each plan holds. Agent a7f2 changes refunds.ts. Because the file is bound, the change is flagged at its plan, refunds.md, and a label reads: the flag is certain. The agent then brings the plan in line with the code, and the plan holds again. A second label reads: the fix is cheap. Agent after agent changes a file somewhere inside the boundary, and every change is flagged at its plan and brought in line.';

export const SUMMARY = 'every change inside the boundary is flagged at its plan, and an agent brings the plan in line';

export const STEPS: FigureStep[] = [
  { text: 'the project holds its code, and the plans beside it' },
  { text: 'a boundary takes in all the code' },
  { text: 'every file inside it is bound to a plan' },
  { agent: 'a7f2', text: 'changes refunds.ts, and the change is flagged at its plan' },
  { agent: 'a7f2', text: 'brings the plan in line with the code, which is cheap' },
];

export const GROUND_STEP = 1;
export const BOUNDARY_STEP = 2;
export const BIND_STEP = 3;
export const CHANGE_STEP = 4;
export const SYNC_STEP = 5;
