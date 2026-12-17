import type { FigureStep } from '@/figure/frame/step-rail';
import type { Field } from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/fields';
import { StoredModel } from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/stored-model';

const LABEL =
  'Actions and questions are kept the same way. Two tables. The first says what it is, whether it is an action or a question, which project it belongs to, which entry of the calendar it came from if there is one, its deadline if it has one, and when it ended. One turn of it says which one, whether an agent or you spoke, when, what was said, which answers there are to choose from, with one recommended, and what there is to look at. From those two follow whose turn it is, what stands in each list, and everything that was ever said.';

const SUMMARY = 'both are a conversation, and the last turn says who is next';

const STEPS: FigureStep[] = [
  { text: 'one thing that needs you' },
  { text: 'every time you or an agent says something is a turn' },
  { text: 'an agent spoke last, so it is your turn' },
];

const ITEM: Field[] = [
  { name: 'what', value: 'such as book the movers' },
  { name: 'kind', value: 'action or question' },
  { name: 'project', value: 'where it belongs' },
  { name: 'from', value: 'a calendar entry, if any' },
  { name: 'deadline', value: 'if it has one' },
  { name: 'ended', value: 'at what moment' },
];

const TURN: Field[] = [
  { name: 'of', value: 'which one' },
  { name: 'by', value: 'an agent or you' },
  { name: 'when', value: 'at what moment' },
  { name: 'says', value: 'a question or an answer' },
  { name: 'answers', value: 'to choose from, if any' },
  { name: 'shows', value: 'what to look at, if any' },
];

const ANSWERS = ['Whose turn is it?', 'What is in each list?', 'What was said before?'];

export const KeptTheSameWay = () => (
  <StoredModel
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    tables={[
      { name: 'Action or question', fields: ITEM },
      { name: 'One turn of it', fields: TURN },
    ]}
    answers={ANSWERS}
  />
);
