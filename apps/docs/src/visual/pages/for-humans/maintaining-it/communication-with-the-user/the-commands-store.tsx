import { Sheet } from '@/figure/drawings/sheet';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';

import { QUESTION_ID } from './refund-question';
import { RemovedSheet } from './removed-sheet';
import { QuestionState, stateBeside } from './the-commands-state';
import { ANSWER_STEP, FOUND_STEP, RAISE_STEP, READ_STEP, RESOLVE_STEP } from './the-commands-story';

const STORE = '_rusu/questions.json';
const LINE_DROP = 78;
const NAME_STRIKE = 182;
export const STORE_CORNER = 20;

interface QuestionLineProps {
  at: Point;
}

const QuestionLine = ({ at }: QuestionLineProps) => (
  <>
    <FigureText {...at} kind='mono' className='fill-coral font-semibold'>
      {QUESTION_ID}
    </FigureText>
    <QuestionState at={stateBeside(at)} />
  </>
);

interface StoreProps {
  store: Box;
}

const StoreSheet = ({ store }: StoreProps) => (
  <Sheet {...store} name={STORE} owner='project'>
    <QuestionLine at={{ x: store.x + 30, y: store.y + LINE_DROP }} />
  </Sheet>
);

export const Store = ({ store }: StoreProps) => (
  <>
    <Part steps={[RAISE_STEP, READ_STEP, ANSWER_STEP, FOUND_STEP]} until={RESOLVE_STEP}>
      <Added step={RAISE_STEP} box={store} corner={STORE_CORNER}>
        <StoreSheet store={store} />
      </Added>
    </Part>
    <Part steps={[RESOLVE_STEP]} until={RESOLVE_STEP + 1}>
      <RemovedSheet box={store} name={STORE} owner='project' strikeWidth={NAME_STRIKE} />
    </Part>
  </>
);
