import { Travel } from '@/figure/acts/travel';
import { Sheet } from '@/figure/drawings/sheet';
import { SHEET_CORNER } from '@/figure/drawings/sheet-layout';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';

import { EmptySlot } from './empty-slot';
import { PER_REFUND, QUESTION_ID } from './refund-question';
import { RemovedSheet } from './removed-sheet';
import { CROSSROAD, CROSSROAD_BOX, USER_AT } from './turn-scene';
import { ANSWER_STEP, ON_STEP, PARK_STEP, PICKED_STEP } from './user-is-away-story';

const CARD: Box = { x: 216, y: 196, width: 160, height: 140 };
const CARD_QUESTION: Point = { x: CARD.x + 16, y: CARD.y + 78 };
const SLOT: Box = { x: CARD.x + 14, y: CARD.y + 94, width: CARD.width - 28, height: 30 };
export const SLOT_TEXT: Point = { x: SLOT.x + 12, y: SLOT.y + 20 };
const ID_STRIKE = 68;

const CardAnswer = () => (
  <FigureText {...SLOT_TEXT} kind='note' className='fill-ink'>
    {PER_REFUND}
  </FigureText>
);

const Parked = () => (
  <Sheet {...CARD} name={QUESTION_ID} owner='agent'>
    <FigureText {...CARD_QUESTION}>{CROSSROAD}</FigureText>
    <EmptySlot box={SLOT} />
    <StepGate
      from={ANSWER_STEP}
      otherwise={
        <FigureText {...SLOT_TEXT} kind='note' className='fill-ink/35'>
          answer
        </FigureText>
      }
    >
      <StepGate at={[ANSWER_STEP]} otherwise={<CardAnswer />}>
        <Travel from={USER_AT} to={SLOT_TEXT} delay={500}>
          <CardAnswer />
        </Travel>
      </StepGate>
    </StepGate>
  </Sheet>
);

export const ParkedQuestion = () => (
  <>
    <Part steps={[PARK_STEP, ON_STEP, ANSWER_STEP]} until={PICKED_STEP}>
      <Added step={PARK_STEP} box={CARD} corner={SHEET_CORNER}>
        <StepGate at={[PARK_STEP]} otherwise={<Parked />}>
          <Travel from={CROSSROAD_BOX} to={CARD} delay={200}>
            <Parked />
          </Travel>
        </StepGate>
      </Added>
    </Part>
    <Part steps={[PICKED_STEP]} until={PICKED_STEP + 1}>
      <RemovedSheet box={CARD} name={QUESTION_ID} owner='agent' strikeWidth={ID_STRIKE} />
    </Part>
  </>
);
