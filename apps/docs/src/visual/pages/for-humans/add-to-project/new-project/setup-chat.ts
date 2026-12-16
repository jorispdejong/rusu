import type { ChatEntry } from './agent-chat';

export const PLACED_STEP = 1;
export const READ_STEP = 2;
export const SETUP_STEP = 3;
export const MANUALS_STEP = 4;
export const ASK_STEP = 5;
export const ANSWER_STEP = 6;
export const DRAFT_STEP = 7;
export const AGREED_STEP = 8;
export const OFFER_STEP = 9;
export const PICK_STEP = 10;
export const DONE_STEP = 11;

export const DESCRIPTION = 'A shop for handmade ceramics';

export const SETUP_CHAT: ChatEntry[] = [
  { kind: 'command', verb: 'Reading', name: 'set-up-project.md', step: READ_STEP },
  { kind: 'work', text: 'Reading what the setup needs', step: MANUALS_STEP },
  { kind: 'agent', lines: ['What is this project?'], step: ASK_STEP },
  { kind: 'user', lines: [DESCRIPTION], step: ANSWER_STEP },
  { kind: 'agent', lines: ['I would write it down like this.', 'Is that right?'], step: DRAFT_STEP },
  { kind: 'user', lines: ['Yes, exactly'], step: AGREED_STEP },
  { kind: 'agent', lines: ['Which of these do you', 'know already?'], step: OFFER_STEP },
  { kind: 'user', lines: ['The stack and the first plan'], step: PICK_STEP },
  { kind: 'command', verb: 'Running', name: 'rusu init --finish', step: DONE_STEP },
  { kind: 'work', text: 'Your project is set up', step: DONE_STEP },
];
