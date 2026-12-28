import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'A manual is opened when it is needed. The front door, AGENTS.md, leads to two manuals: the manual of the plan folders, at the start of every session, and the manual of self-maintenance, when the way of working changes. Each of those leads on to more manuals, and each link names the moment that opens it. From the manual of the plan folders: placing a request, when no plan holds the request. Binding a plan to code, before work on a plan that describes code. Closing out, before the first commit of a session. Merging, before a branch is merged. From the manual of self-maintenance: writing an instruction, before a statement is written. Writing PROJECT.md, before PROJECT.md is edited. Agent a7f2 reads the front door and the manual of the plan folders. Before its first commit it opens closing out. Every other manual stays closed, and fades.';

export const SUMMARY =
  'each manual of the engine names the moment that opens the next, so an agent reads only what its work needs';

export const STEPS: FigureStep[] = [
  { text: 'the front door leads to two manuals, and each link names the moment that opens it' },
  { text: 'the manual of the plan folders leads on, and each link names the moment that opens it' },
  { text: 'the manual of self-maintenance does the same' },
  { agent: 'a7f2', text: 'arrives and reads the front door' },
  { agent: 'a7f2', text: 'reads the manual of the plan folders' },
  { agent: 'a7f2', text: 'is about to commit, so it opens closing out, and every other manual stays closed' },
];

export const DOOR_STEP = 1;
export const PLANNING_STEP = 2;
export const UPKEEP_STEP = 3;
export const UNREAD_STEP = 6;
