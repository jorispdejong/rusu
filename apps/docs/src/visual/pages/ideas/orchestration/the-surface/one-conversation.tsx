import type { FigureStep } from '@/figure/frame/step-rail';
import type { Field } from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/fields';
import { StoredModel } from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/stored-model';

const LABEL =
  'One conversation, three lists. Two tables. The first holds one conversation: what it is about, which project it belongs to, which entry of the calendar it came from if there is one, its deadline if it has one, and when it ended. The second holds one turn of it: which conversation, whether an agent or you spoke, when, whether it asks you to do something or to answer something, what was said, which answers there are to choose from, its background, which is empty until you ask for it, the files it points to, which is usually one plan, what is attached, and which agent picked it up. The last turn says in which list it stands. When an agent asks you to do something, it stands in Actions. When an agent asks you something, it stands in Questions. When you spoke last, it stands in Queue.';

const SUMMARY = 'the last turn says in which list it stands';

const STEPS: FigureStep[] = [
  { text: 'everything that goes back and forth is one conversation' },
  { text: 'every time you or an agent says something is a turn' },
  { text: 'the last turn says in which list it stands' },
];

const CONVERSATION: Field[] = [
  { name: 'what', value: 'such as book the movers' },
  { name: 'project', value: 'where it belongs' },
  { name: 'from', value: 'a calendar entry, if any' },
  { name: 'deadline', value: 'if it has one' },
  { name: 'ended', value: 'at what moment' },
];

const TURN: Field[] = [
  { name: 'of', value: 'which conversation' },
  { name: 'by', value: 'an agent or you' },
  { name: 'when', value: 'at what moment' },
  { name: 'asks', value: 'to do or to answer' },
  { name: 'says', value: 'what was said' },
  { name: 'answers', value: 'to choose from, if any' },
  { name: 'background', value: 'empty until you ask' },
  { name: 'files', value: 'usually one plan' },
  { name: 'attached', value: 'text or a file, if any' },
  { name: 'taken', value: 'by which agent, if any' },
];

const ANSWERS = ['Asks to do: in Actions', 'Asks to answer: in Questions', 'You spoke last: in Queue'];

export const OneConversation = () => (
  <StoredModel
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    tables={[
      { name: 'One conversation', fields: CONVERSATION },
      { name: 'One turn of it', fields: TURN },
    ]}
    answers={ANSWERS}
  />
);
