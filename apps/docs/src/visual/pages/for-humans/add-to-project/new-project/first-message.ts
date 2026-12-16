import type { ChatEntry } from './agent-chat';

export const ASK_STEP = 1;
export const READ_STEP = 2;
export const INSTALL_STEP = 3;
export const CHECK_STEP = 4;
export const INIT_STEP = 5;

export const FIRST_MESSAGE: ChatEntry[] = [
  { kind: 'user', lines: ['Read docs.rusu.app/for-agents', 'and add Rusu to my project'], step: ASK_STEP },
  { kind: 'work', text: 'Reading the docs', step: READ_STEP },
  { kind: 'work', text: 'Installing Rusu', step: INSTALL_STEP },
  { kind: 'work', text: 'Checking your machine', step: CHECK_STEP },
  { kind: 'work', text: 'Starting in a new folder', step: INIT_STEP },
];
