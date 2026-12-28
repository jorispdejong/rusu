import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'Where a question is kept. A project holds _rusu/, and in it two stores: questions.json, and user/questions.json, which git ignores. The rusu program stands outside the project. Agent a7f2 raises question q-7f3a, refund limit, through rusu questions raise, and the command stores it in questions.json. a7f2 then raises q-5e20, test account, marked as the user’s own, and the command stores it in user/questions.json. The agent never opens a store itself. Git brings the project to another user. questions.json comes along with q-7f3a, and user/questions.json stays behind.';

export const SUMMARY = 'the command keeps the questions, and a question about one user stays out of git';

export const STEPS: FigureStep[] = [
  { text: 'two stores in _rusu/, one of them ignored by git' },
  { agent: 'a7f2', text: 'raises q-7f3a through the command, which stores it in questions.json' },
  { agent: 'a7f2', text: 'raises q-5e20 as the user’s own, which goes into user/questions.json' },
  { text: 'git brings the project to another user, without user/questions.json' },
];

export const STORES_STEP = 1;
export const RAISE_STEP = 2;
export const OWN_STEP = 3;
export const SHARED_STEP = 4;
