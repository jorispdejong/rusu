import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'A question. Agent a7f2 raises a question, and its parts stand one under the other. Its path is _rusu/plans/payments/refunds.md. Its header is Refund limit. Its problem reads: refunds go to store credit, and a large one may need a check. Its question is: does a refund have a limit? It has two options, each a label and a description: no limit, every refund goes through, and a limit per refund, large ones wait for a check. Neither is recommended. multiSelect is false. The answer is empty. The question gets its id, q-7f3a, when it is raised. What the user builds shows the question with its options, and adds Other, which is never stored. The user chooses a limit per refund, and the choice fills the answer.';

export const SUMMARY = 'a question has one fixed shape, and its answer is empty until the user gives one';

export const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'writes the path, the header, the problem and the question' },
  { agent: 'a7f2', text: 'writes the options, each a label and a description, and recommends none' },
  { text: 'the question gets its id when it is raised, and its answer is empty' },
  { text: 'what the user builds shows it, and adds Other, which is never stored' },
  { text: 'the user chooses, and the answer holds the chosen option' },
];

export const WRITE_STEP = 1;
export const OPTIONS_STEP = 2;
export const ID_STEP = 3;
export const VIEW_STEP = 4;
export const ANSWER_STEP = 5;
