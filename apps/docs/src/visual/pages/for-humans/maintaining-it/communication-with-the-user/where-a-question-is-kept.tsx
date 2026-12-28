import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { COMMAND_CORNER, CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { Place } from '@/figure/drawings/place';
import { Pools } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { SHEET_CORNER } from '@/figure/drawings/sheet-layout';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';

import { HEADER, QUESTION_ID } from './refund-question';
import { Stored, StoredLine, lineOf } from './where-a-question-is-kept-lines';
import { type KeptScene, TALL, WIDE } from './where-a-question-is-kept-scene';
import {
  LABEL,
  OWN_STEP,
  RAISE_STEP,
  SHARED_STEP,
  STEPS,
  STORES_STEP,
  SUMMARY,
} from './where-a-question-is-kept-story';

const RAISER = 'raiser';
const RAISER_STOPS = [ABSENT, 0, 0, 0];

const COMMAND = 'rusu questions raise';
const SHARED_STORE = 'questions.json';
const OWN_STORE = 'user/questions.json';
const SHARED_LINE = { id: QUESTION_ID, header: HEADER };
const OWN_LINE = { id: 'q-5e20', header: 'Test account' };

const NOTE_DROP = 24;

const noteOf = (store: Box): Point => ({ x: store.x + store.width / 2, y: store.y + store.height + NOTE_DROP });

interface SharedCopyProps {
  store: Box;
}

const SharedCopy = ({ store }: SharedCopyProps) => (
  <Sheet {...store} name={SHARED_STORE} owner='project'>
    <StoredLine at={lineOf(store)} line={SHARED_LINE} />
  </Sheet>
);

const drawingOf = (layout: KeptScene) => {
  const chipBox = commandChipBox(layout.chip, COMMAND);
  const chipOut = { x: layout.chip.x + chipBox.width - 40, y: layout.chip.y + 6 };

  return (
    <>
      <Pools pools={layout.pools} />
      <Place {...layout.program} name='the rusu program' isOutside delay={100} steps={[STORES_STEP]} />
      <CommandChip {...layout.chip} command={COMMAND} delay={300} steps={[STORES_STEP]} />
      <Place {...layout.project} name='project' delay={100} steps={[STORES_STEP]} />
      <FolderCard {...layout.folder} name='_rusu/' delay={200} steps={[STORES_STEP]}>
        <Sheet {...layout.shared} name={SHARED_STORE} owner='project' delay={350} steps={[STORES_STEP]} />
        <Sheet {...layout.own} name={OWN_STORE} owner='project' delay={450} steps={[STORES_STEP]} />
      </FolderCard>
      <Part steps={[STORES_STEP]}>
        <FigureText {...noteOf(layout.own)} kind='note' anchor='middle' delay={600}>
          git ignores it
        </FigureText>
      </Part>
      <Stored store={layout.shared} line={SHARED_LINE} step={RAISE_STEP} from={chipOut} />
      <Stored store={layout.own} line={OWN_LINE} step={OWN_STEP} from={chipOut} />
      <Part steps={[SHARED_STEP]}>
        <Place {...layout.other} name='project' delay={100} />
        <FolderCard {...layout.otherFolder} name='_rusu/' delay={200} />
        <User {...layout.otherUser} label='another user' delay={200} />
        <Added step={SHARED_STEP} box={layout.otherStore} corner={SHEET_CORNER}>
          <StepGate at={[SHARED_STEP]} otherwise={<SharedCopy store={layout.otherStore} />}>
            <Travel from={layout.shared} to={layout.otherStore} delay={500}>
              <SharedCopy store={layout.otherStore} />
            </Travel>
          </StepGate>
        </Added>
      </Part>
      <OnArrival actor={RAISER} stop={0}>
        <Flash {...chipBox} corner={COMMAND_CORNER} />
      </OnArrival>
      <Actor id={RAISER} route={layout.raiser} stepStops={RAISER_STOPS} rest='stay' names={['a7f2']} />
    </>
  );
};

export const WhereAQuestionIsKept = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
