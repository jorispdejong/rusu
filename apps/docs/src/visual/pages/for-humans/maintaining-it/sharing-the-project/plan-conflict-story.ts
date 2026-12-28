import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'A project. Its code holds a website, with sign-in and account, and payments, with refunds. Its plan folders stand beside the code, inside the project, and its history, main, runs below the project. On one branch, agent 3c9e adds a retry to refunds and stamps. On another branch, agent a7f2 adds a limit to refunds and stamps. 3c9e joins its branch to main first. When a7f2 joins its branch, the code of refunds merges cleanly, but both branches rewrote the plan of refunds, so the plan conflicts. a7f2 rewrites the plan so it states what is true with both the retry and the limit in place. It commits the merge and stamps the plan again, because the rewrite is newer than both stamps.';

export const SUMMARY = 'a conflict in a plan is resolved by rewriting the plan, so it holds with both changes in place';

export const STEPS: FigureStep[] = [
  { text: 'the project, its plans, and the history main' },
  { agent: '3c9e', text: 'adds a retry to refunds on a branch, and stamps' },
  { agent: 'a7f2', text: 'adds a limit to refunds on another branch, and stamps' },
  { agent: '3c9e', text: 'joins its branch to main' },
  { agent: 'a7f2', text: 'joins its branch: the code merges cleanly, the plan conflicts' },
  { agent: 'a7f2', text: 'rewrites the plan, so it holds with both the retry and the limit' },
  { agent: 'a7f2', text: 'commits the merge, and stamps the plan again' },
];

export const RETRY_STEP = 2;
export const LIMIT_STEP = 3;
export const FIRST_MERGE_STEP = 4;
export const CONFLICT_STEP = 5;
export const REWRITE_STEP = 6;
export const SECOND_MERGE_STEP = 7;
