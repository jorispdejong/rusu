import type { ChatEntry } from './agent-chat';

export const PROJECT_STEP = 1;
export const COPY_STEP = 2;
export const CONFLICT_STEP = 3;
export const ASK_STEP = 4;
export const SETTLE_STEP = 5;
export const FINISH_STEP = 6;
export const DONE_STEP = 7;

export const PLACING_CHAT: ChatEntry[] = [
  { kind: 'command', verb: 'Running', name: 'rusu init', step: COPY_STEP },
  { kind: 'agent', lines: ['You already have a CLAUDE.md.', 'Can I add one line to it?'], step: ASK_STEP },
  { kind: 'user', lines: ['Yes, go ahead'], step: SETTLE_STEP },
  { kind: 'command', verb: 'Running', name: 'rusu init --finish', step: FINISH_STEP },
  { kind: 'work', text: 'Every file is in place', step: DONE_STEP },
];
