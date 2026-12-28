import { ABSENT } from '@/figure/agent/route';
import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'A project that grows. It starts as a new, empty project, with an empty box for its own work. Rusu is added: the _rusu folder appears inside it, with AGENTS.md below it as the door. Inside the folder the instructions stand as flat building blocks, each inside a dotted line that says whose it is. The block of Rusu, the manuals of the engine, is at the bottom. PROJECT.md, the first block of this project, stands on top of it. Above that is room for the blocks of the user, still empty. Beside them, inside a dotted line of their own, stand the plan folders, one root plan with nothing under it. Then agents come in one after another. Each arrives knowing nothing, enters through AGENTS.md and reads the folder. One adds a website with sign-in in it, and their plans join the tree, one inside the other. The next adds payments, with its plan and a testing block for the project. The next adds an account page to the website, and design.md to the user instructions, which requires paper.design, a tool outside the project. The next adds refunds inside payments, and an issues block for the project that uses linear.app. Beside it all stands self-maintenance, with its manual SELF_MAINTENANCE.md. It keeps the instructions true, and leaves the plan folders alone. While the next agent works on payments, an instruction block falls behind and is marked out of date. A subagent leaves the self-maintenance box with the manual, goes into _rusu, and brings the block back to true, and its mark turns to a check. It goes home, reads the manual again, and does the same for other blocks in turn, again and again as the project grows.';

export const SUMMARY = 'a project grows as agents work in it, and _rusu/ grows with it and stays true';

export const STEPS: FigureStep[] = [
  { text: 'a new project, still empty' },
  { text: 'Rusu is added: _rusu/, with AGENTS.md as the door' },
  { text: 'the bottom block is Rusu: its manuals, the same in every project' },
  { text: 'PROJECT.md stands on top: the first block of this project' },
  { text: 'above it, room for the blocks of the user, still empty' },
  { text: 'the plan folders: one root plan, with nothing under it yet' },
  { agent: 'a7f2', text: 'arrived knowing nothing, entered by AGENTS.md, read _rusu/' },
  { agent: 'a7f2', text: 'added a website with sign-in, and their plans joined the tree' },
  { agent: '3c9e', text: 'added payments, with its plan and a testing block' },
  { agent: 'e41b', text: 'added an account page, and design.md for the user, which requires paper.design' },
  { agent: '9b05', text: 'added refunds inside payments, and an issues block that uses linear.app' },
  { agent: '5d10', text: 'works on payments while a subagent brings what fell behind back to true' },
];

export const PROJECT_STEP = 1;
export const FOLDER_STEP = 2;
export const ENGINE_STEP = 3;
export const INSTRUCTIONS_STEP = 4;
export const USER_STEP = 5;
export const PLANS_STEP = 6;
export const READ_STEP = 7;
export const SIGN_IN_STEP = 8;
export const PAYMENTS_STEP = 9;
export const DESIGN_STEP = 10;
export const REFUNDS_STEP = 11;
export const UPKEEP_STEP = 12;

export const READ_STOP = 1;
export const WORK_STOP = 2;

export const stopsOf = (atSteps: Record<number, number>): number[] =>
  STEPS.map((_, index) => atSteps[index + 1] ?? ABSENT);

export type Spot = 'signIn' | 'payments' | 'design' | 'refunds';

type Worker = { id: string; name: string; stops: number[]; spot: Spot };

export const WORKERS: Worker[] = [
  { id: 'first', name: 'a7f2', stops: stopsOf({ [READ_STEP]: READ_STOP, [SIGN_IN_STEP]: WORK_STOP }), spot: 'signIn' },
  { id: 'second', name: '3c9e', stops: stopsOf({ [PAYMENTS_STEP]: WORK_STOP }), spot: 'payments' },
  { id: 'third', name: 'e41b', stops: stopsOf({ [DESIGN_STEP]: WORK_STOP }), spot: 'design' },
  { id: 'fourth', name: '9b05', stops: stopsOf({ [REFUNDS_STEP]: WORK_STOP }), spot: 'refunds' },
  { id: 'fifth', name: '5d10', stops: stopsOf({ [UPKEEP_STEP]: WORK_STOP }), spot: 'payments' },
];
