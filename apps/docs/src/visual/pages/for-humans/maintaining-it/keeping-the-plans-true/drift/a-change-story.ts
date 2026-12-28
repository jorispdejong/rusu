import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'A change reaches the plan. refunds.md says refunds go to the card, and coverage.json binds it to refunds.ts and rules.ts, both stamped at the commit a0ac. Agent a7f2 changes refunds.ts so refunds go to store credit, and commits it as c41d. The plan does not move, and it reads exactly as true as before: it is stale. DRIFT.md pops into the plan folders and flags refunds.md, and the flag is certain, because it reads only the history: a covered file changed after its stamp. Whether the plan is still right is left to an agent. Agent 3c9e edits the text of account.md and commits it, and nothing is flagged, because drift runs only from the code to the plan. A label reads: a plan edit flags nothing. Agent a7f2 then reads refunds.md and refunds.ts side by side, finds the plan wrong, and rewrites it: refunds go to store credit. A label reads: kept if right, rewritten if wrong. It commits e5f0, and refunds.ts is stamped again at that newest commit. A label reads: stamped again either way. rules.ts keeps its stamp. DRIFT.md is gone, and the plan holds again. Agent after agent keeps bringing the plan back to true as the code changes.';

export const SUMMARY =
  'a change to the code flags its plan, and an agent brings the plan back to true and stamps it again';

export const STEPS: FigureStep[] = [
  { text: 'plan and code agree, and the code is stamped at a0ac' },
  { agent: 'a7f2', text: 'changes refunds.ts, so refunds go to store credit' },
  { agent: 'a7f2', text: 'commits it: the plan does not move, and is stale' },
  { text: 'DRIFT.md flags refunds.md: its code changed after the stamp' },
  { text: 'whether the plan is still right is left to an agent' },
  { agent: '3c9e', text: 'edits the text of account.md' },
  { agent: '3c9e', text: 'commits it, and nothing is flagged: drift runs only from code to plan' },
  { agent: 'a7f2', text: 'reads refunds.md: refunds go to the card' },
  { agent: 'a7f2', text: 'reads refunds.ts beside it: the plan is wrong' },
  { agent: 'a7f2', text: 'rewrites the plan: refunds go to store credit' },
  { agent: 'a7f2', text: 'commits, stamps refunds.ts again, and DRIFT.md is gone' },
];

export const GROUND_STEP = 1;
export const CHANGE_STEP = 2;
export const COMMIT_STEP = 3;
export const FLAG_STEP = 4;
export const AGENT_STEP = 5;
export const EDIT_STEP = 6;
export const QUIET_STEP = 7;
export const REWRITE_STEP = 10;
export const STAMP_STEP = 11;
