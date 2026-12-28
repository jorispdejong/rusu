import type { FigureStep } from '@/figure/frame/step-rail';

export const AWAY_LABEL =
  'The user is away. The prompt of agent a7f2 reads: work on refunds, the user is away. a7f2 reads the manual of communication, and leaves the one for the user who is there unread. At refunds.md it meets a crossroad that is not its own: a refund limit? It parks the question as q-7f3a, with an empty answer, marks refunds.md blocked and goes on with account.md, which the question does not block. When it suits the user, the user answers the parked question: a limit per refund. A later agent, e41b, picks the work up from the answer, writes it into refunds.md, removes the question, and refunds.md is in progress again.';

export const AWAY_SUMMARY =
  'with the user away, the agent parks the question and goes on with the work it does not block';

export const AWAY_STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'reads a prompt that says the user is away' },
  { agent: 'a7f2', text: 'reads the manual of communication, which says what to do while the user is away' },
  { agent: 'a7f2', text: 'meets a crossroad that is not its own: a refund limit?' },
  { agent: 'a7f2', text: 'parks the question, with an empty answer' },
  { agent: 'a7f2', text: 'marks refunds.md [!], and goes on with account.md' },
  { text: 'the user answers when it suits them' },
  { agent: 'e41b', text: 'picks the work up from the answer, and removes the question' },
];

export const PARK_STEP = 4;
export const ON_STEP = 5;
export const ANSWER_STEP = 6;
export const PICKED_STEP = 7;
