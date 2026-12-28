import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'What a question blocks. The tree of plans is in progress, with sign-in done. Question q-7f3a, does a refund have a limit?, has the path _rusu/plans/payments/refunds.md, and points at the plan refunds. Agent a7f2 marks refunds blocked itself, and the marker travels up the tree to payments. The root stays in progress, because account is still open, and a7f2 goes on with account. Question q-2b91, should Rust get a convention?, has no path. It points at no plan and blocks none, and its problem says what each answer leads to: if yes, a convention is written for Rust, and if no, Rust follows no convention.';

export const SUMMARY = 'a question with a path blocks that plan, and a question without one blocks none';

export const STEPS: FigureStep[] = [
  { text: 'q-7f3a has a path, and points at refunds' },
  { agent: 'a7f2', text: 'marks refunds [!] itself' },
  { agent: 'a7f2', text: 'lets the marker travel up, to payments' },
  { agent: 'a7f2', text: 'goes on with account, which the question does not block' },
  { text: 'q-2b91 has no path, blocks no plan, and says what each answer leads to' },
];

export const POINTS_STEP = 1;
export const MARK_STEP = 2;
export const UP_STEP = 3;
export const ALONE_STEP = 5;
