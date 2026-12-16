import type { ChatEntry } from './agent-chat';

export const PLACED_STEP = 1;
export const READ_STEP = 2;
export const SETUP_STEP = 3;
export const ASK_STEP = 4;
export const ANSWER_STEP = 5;
export const OFFER_STEP = 6;
export const PICK_STEP = 7;
export const ASK_STACK_STEP = 8;
export const ANSWER_STACK_STEP = 9;
export const ASK_PLAN_STEP = 10;
export const ANSWER_PLAN_STEP = 11;
export const WRITE_PLAN_STEP = 12;

export const DESCRIPTION = 'A shop for handmade ceramics';
export const STACK = 'Next.js and Supabase';
export const FIRST_PLAN = 'The page of one product';

export const SETUP_CHAT: ChatEntry[] = [
  { kind: 'command', verb: 'Reading', name: 'set-up-project.md', step: READ_STEP },
  { kind: 'work', text: 'Reading what the setup needs', step: SETUP_STEP },
  { kind: 'agent', lines: ['What is this project?'], step: ASK_STEP },
  { kind: 'user', lines: [DESCRIPTION], step: ANSWER_STEP },
  {
    kind: 'options',
    title: 'Optional',
    question: 'What do you know already?',
    options: [
      { name: 'The stack', isPicked: true },
      { name: "The project's way of working", isPicked: false },
      { name: 'Your way of working', isPicked: false },
      { name: 'The first plan', isPicked: true },
    ],
    step: OFFER_STEP,
    pickStep: PICK_STEP,
  },
  { kind: 'agent', lines: ['What is the stack?'], step: ASK_STACK_STEP },
  { kind: 'user', lines: [STACK], step: ANSWER_STACK_STEP },
  { kind: 'agent', lines: ['What gets built first?'], step: ASK_PLAN_STEP },
  { kind: 'user', lines: [FIRST_PLAN], step: ANSWER_PLAN_STEP },
];
