import type { FigureStep } from '@/figure/frame/step-rail';

export const THERE_LABEL =
  'The user is there. The prompt of agent a7f2 reads: work on refunds, and says nothing of the user, so the user is there. a7f2 reads the manual of communication, and then the manual for the user who is there. At refunds.md it meets a crossroad that is not its own: a refund limit? It asks in the chat, with the question and its two directions, no limit and a limit per refund. The user answers in the chat: a limit per refund. a7f2 writes the answer into refunds.md at once.';

export const THERE_SUMMARY =
  'with the user there, the agent asks in the chat and writes the answer into the plan at once';

export const THERE_STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'reads a prompt that says nothing of the user, so the user is there' },
  { agent: 'a7f2', text: 'reads the manual of communication, and the one for the user who is there' },
  { agent: 'a7f2', text: 'meets a crossroad that is not its own: a refund limit?' },
  { agent: 'a7f2', text: 'asks in the chat' },
  { text: 'the user answers in the chat' },
  { agent: 'a7f2', text: 'writes the answer into refunds.md at once' },
];

export const ASK_STEP = 4;
export const ANSWER_STEP = 5;
export const FOLD_STEP = 6;
