import type { FigureStep } from '@/figure/frame/step-rail';
import type { Field } from '@/visual/pages/ideas/orchestration/calendar/data-model/fields';
import { StoredModel } from '@/visual/pages/ideas/orchestration/calendar/data-model/stored-model';

const LABEL =
  'What an item is made of. Two tables. An item says what it is, whether it asks you to decide, to do or to look, which project it belongs to, which entry of the calendar it came from if there is one, its deadline if it has one, and when it ended. One turn of it says which item, whether an agent or you spoke, when, what was said, and which answers there are to choose from, with one recommended. From those two follow whose turn it is, what stands in your list, and everything that was ever said.';

const SUMMARY = 'an item is a conversation, and the last turn says who is next';

const STEPS: FigureStep[] = [
  { text: 'an item is one thing that needs you' },
  { text: 'every time you or an agent says something is a turn' },
  { text: 'an agent spoke last, so it is your turn' },
];

const ITEM: Field[] = [
  { name: 'what', value: 'such as book the movers' },
  { name: 'asks', value: 'decide, do or look' },
  { name: 'project', value: 'where it belongs' },
  { name: 'from', value: 'a calendar entry, if any' },
  { name: 'deadline', value: 'if it has one' },
  { name: 'ended', value: 'at what moment' },
];

const TURN: Field[] = [
  { name: 'item', value: 'which item' },
  { name: 'by', value: 'an agent or you' },
  { name: 'when', value: 'at what moment' },
  { name: 'says', value: 'a question or an answer' },
  { name: 'answers', value: 'to choose from, if any' },
];

const ANSWERS = ['Whose turn is it?', 'What is in your list?', 'What was said before?'];

export const WhatItIsMadeOf = () => (
  <StoredModel
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    tables={[
      { name: 'Item', fields: ITEM },
      { name: 'One turn of it', fields: TURN },
    ]}
    answers={ANSWERS}
  />
);
