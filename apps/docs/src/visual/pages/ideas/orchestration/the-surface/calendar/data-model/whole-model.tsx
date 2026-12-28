import type { FigureStep } from '@/figure/frame/step-rail';
import type { Field } from '@/visual/pages/ideas/orchestration/the-surface/fields';
import { StoredModel } from '@/visual/pages/ideas/orchestration/the-surface/stored-model';

const LABEL =
  'The whole model. Two tables. An entry says what it is, whether it is for an agent or only for you, when it starts and ends, whether it takes the whole day, in which time zone, how it repeats and what it is about. One time of an entry is written down when something happened with it: which entry, which time, the new start and end when it is moved, and whether it is cancelled or done. From those two the calendar answers four questions: what is due and for whom, when you are busy, what is coming up, and what happened.';

const SUMMARY = 'two things are stored, and they answer the four questions';

const STEPS: FigureStep[] = [
  { text: 'an entry is a reminder or an event' },
  { text: 'one time of it, when something happened with it' },
  { text: 'together they answer the four questions' },
];

const ENTRY: Field[] = [
  { name: 'what', value: 'its name' },
  { name: 'for', value: 'an agent, or only you' },
  { name: 'starts', value: 'a date and a time' },
  { name: 'ends', value: 'only an event' },
  { name: 'whole day', value: 'when it has no time' },
  { name: 'zone', value: 'such as Amsterdam' },
  { name: 'repeats', value: 'such as every day' },
  { name: 'about', value: 'where the to-do stands' },
];

const ONE_TIME: Field[] = [
  { name: 'entry', value: 'which entry' },
  { name: 'time', value: 'which time of it' },
  { name: 'starts', value: 'when it is moved' },
  { name: 'ends', value: 'when that changes' },
  { name: 'cancelled', value: 'this time only' },
  { name: 'done', value: 'by an agent, and when' },
];

const QUESTIONS = ['What is due, and for whom?', 'When are you busy?', 'What is coming up?', 'What happened?'];

export const WholeModel = () => (
  <StoredModel
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    tables={[
      { name: 'Entry', fields: ENTRY },
      { name: 'One time of it', fields: ONE_TIME },
    ]}
    answers={QUESTIONS}
  />
);
