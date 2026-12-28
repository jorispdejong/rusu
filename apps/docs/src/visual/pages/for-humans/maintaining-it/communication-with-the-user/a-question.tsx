import { Actor } from '@/figure/agent/actor';
import { Pools } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';

import { AnswerRow, FieldRows, IdRow } from './a-question-rows';
import { type QuestionScene, TALL, WIDE, cardHeight } from './a-question-scene';
import { LABEL, STEPS, SUMMARY, VIEW_STEP, WRITE_STEP } from './a-question-story';
import { QuestionView } from './a-question-view';

const WRITER = 'writer';
const WRITER_STOPS = [0, 1, 1, 1, 1];

const drawingOf = (layout: QuestionScene) => (
  <>
    <Pools pools={layout.pools} />
    <Sheet {...layout.card} height={cardHeight(layout)} caps='question' owner='agent' delay={100} steps={[WRITE_STEP]}>
      <IdRow layout={layout} />
      <FieldRows layout={layout} />
      <AnswerRow layout={layout} />
    </Sheet>
    <QuestionView view={layout.view} />
    <User {...layout.user} label='user' delay={200} steps={[VIEW_STEP]} />
    <Actor id={WRITER} route={layout.writer} stepStops={WRITER_STOPS} rest='stay' names={['a7f2']} />
  </>
);

export const AQuestion = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
