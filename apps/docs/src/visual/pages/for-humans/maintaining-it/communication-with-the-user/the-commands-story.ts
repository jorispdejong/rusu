import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'The commands. The rusu program holds five commands: rusu questions raise, list, show, answer and resolve. Agent a7f2 runs raise, and _rusu/questions.json appears, holding q-7f3a, open. What the user builds runs list and show, and prints q-7f3a, open, with its header, Refund limit, its question, does a refund have a limit?, and its two options. The user runs answer, and chooses a limit per refund. q-7f3a turns from open to answered, in the store and in what the user builds. A later agent, e41b, runs list and finds the answered question. It acts on the answer and runs resolve. The question is removed, and with it the last line of the store, so the store is gone.';

export const SUMMARY = 'five commands are the only way to the questions, and each can print JSON';

export const STEPS: FigureStep[] = [
  { text: 'five commands, and no question yet' },
  { agent: 'a7f2', text: 'runs raise, and the store holds q-7f3a, open' },
  { text: 'what the user builds runs list and show' },
  { text: 'the user runs answer, and q-7f3a is answered' },
  { agent: 'e41b', text: 'runs list, and finds the answered question' },
  { agent: 'e41b', text: 'acts on the answer and runs resolve, and the question is gone' },
];

export const COMMANDS_STEP = 1;
export const RAISE_STEP = 2;
export const READ_STEP = 3;
export const ANSWER_STEP = 4;
export const FOUND_STEP = 5;
export const RESOLVE_STEP = 6;
