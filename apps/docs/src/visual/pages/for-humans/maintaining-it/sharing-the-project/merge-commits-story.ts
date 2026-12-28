import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'A project. Its code holds a website, with sign-in and account, and payments, with refunds. Its plan folders stand beside the code, inside the project, and its history, main, runs below the project. Agent 3c9e works on refunds on a branch that leaves main. It commits refunds and its plan on the branch, and stamps last, so the stamp records the commit of refunds. A rebase or a squash would replace those commits with one new commit. The stamp would then point at a commit that no longer exists, and the whole change would read as drift. So 3c9e joins the branch to main with a merge commit instead. Every commit of the branch stays, and the stamp still holds.';

export const SUMMARY = 'a branch joins main in a merge commit, so every stamp still points at a commit that exists';

export const STEPS: FigureStep[] = [
  { text: 'the project, its plans, and the history main' },
  { agent: '3c9e', text: 'works on refunds, on a branch' },
  { agent: '3c9e', text: 'commits refunds and its plan on the branch' },
  { agent: '3c9e', text: 'stamps last: the stamp records the commit of refunds' },
  { text: 'a rebase or a squash would replace these commits with a new one' },
  { text: 'the stamp would point at a commit that is gone, and all of it reads as drift' },
  { agent: '3c9e', text: 'joins the branch to main with a merge commit instead' },
  { text: 'every commit of the branch stays, and the stamp still holds' },
];

export const BRANCH_STEP = 2;
export const COMMIT_STEP = 3;
export const STAMP_STEP = 4;
export const SQUASH_STEP = 5;
export const LOST_STEP = 6;
export const MERGE_STEP = 7;
export const HOLDS_STEP = 8;
