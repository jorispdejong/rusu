import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'Three kinds of instructions. At the base stands the Rusu engine, with recursive planning and self-maintenance. It is the same in every project. On it stand the project instructions, PROJECT.md and the conventions. They are committed, and hold for every user of the project. On top stand the user instructions of two users, user A and user B. Each has a USER.md of their own, ignored by git. A convention of the project states that it needs a test user. The USER.md of user A holds the test user of user A, and the USER.md of user B holds the test user of user B. The project designs in Paper, and user B designs in code. Where the two disagree, the user instruction holds for user B, and the project instruction stays as it is. Agent a7f2 works for user A and reads the engine, the project instructions and the user instructions of user A, so it designs in Paper. Agent e41b works for user B and reads the same engine and the same project instructions, and the user instructions of user B, so it designs in code.';

export const SUMMARY =
  'the engine is the same in every project, the project instructions hold for every user, and each user has their own user instructions, which hold for that user';

export const STEPS: FigureStep[] = [
  { text: 'the Rusu engine is the base, the same in every project' },
  { text: 'the project instructions stand on it, committed, the same for every user of the project' },
  { text: 'two users work on the project, each with their own user instructions, ignored by git' },
  { text: 'a convention of the project states what it needs from a user, a test user' },
  { text: 'the user instructions of each user hold that user’s answer' },
  { text: 'the project designs in Paper and user B designs in code, so for user B the user instruction holds' },
  {
    agent: 'a7f2',
    text: 'works for user A, reads the engine, the project instructions and user A’s, and designs in Paper',
  },
  { agent: 'e41b', text: 'works for user B, reads the same two and user B’s, and designs in code' },
];

export const ENGINE_STEP = 1;
export const PROJECT_STEP = 2;
export const USERS_STEP = 3;
export const NEED_STEP = 4;
export const ANSWER_STEP = 5;
export const HOLDS_STEP = 6;
