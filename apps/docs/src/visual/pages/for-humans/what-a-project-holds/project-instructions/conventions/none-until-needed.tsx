import { Mark } from '@/figure/acts/flip';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Choice } from '@/figure/drawings/choice';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { cardBox } from '@/figure/drawings/file-card';
import { FileCard } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { Pools } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { lineBoxes, sheetHeight } from '@/figure/drawings/sheet-layout';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { stepsFrom } from '@/figure/player/step-sequence';
import { Added } from '@/visual/pages/for-humans/added';
import { BLOCK_CORNER, Block } from '@/visual/pages/for-humans/block';
import { OUTLINE_CORNER, OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { blockBox } from '@/visual/pages/for-humans/parts';

import { NONE_UNTIL_SCENES, type NoneUntilScene } from './none-until-scene';
import {
  FIRST_TEST_STEP,
  FIRST_YES_STEP,
  FITTING,
  LABEL,
  LAST_STEP,
  MANUAL_LINES,
  MOMENT_LINES,
  NONE_NOTE,
  NO_TEMPLATE_STEP,
  RELEASE_STEP,
  RESEARCH_STEP,
  SECOND_YES_STEP,
  STEPS,
  SUMMARY,
  TEMPLATES,
  TEMPLATE_STEP,
  TESTING_STEP,
} from './none-until-story';

const TESTER = 'tester';
const RELEASER = 'releaser';
const AT_MOMENT = 0;
const AT_LIBRARY = 1;
const AT_USER = 2;
const AT_ONLINE = 3;
const TESTER_WRITES = 3;
const RELEASER_WRITES = 4;
const TESTER_STOPS = [
  ABSENT,
  AT_MOMENT,
  AT_LIBRARY,
  AT_USER,
  TESTER_WRITES,
  TESTER_WRITES,
  TESTER_WRITES,
  TESTER_WRITES,
  TESTER_WRITES,
  TESTER_WRITES,
];
const RELEASER_STOPS = [
  ABSENT,
  ABSENT,
  ABSENT,
  ABSENT,
  ABSENT,
  AT_MOMENT,
  AT_LIBRARY,
  AT_USER,
  AT_ONLINE,
  RELEASER_WRITES,
];

const spanOf = (boxes: Box[]): Box => {
  const first = boxes[0]!;
  const last = boxes.at(-1)!;
  return { x: first.x, y: first.y, width: first.width, height: last.y + last.height - first.y };
};

const docsBox = ({ online: { docs } }: NoneUntilScene): Box => ({ ...cardBox(docs, docs.name), width: docs.width });

interface SceneProps {
  scene: NoneUntilScene;
}

const Library = ({ scene }: SceneProps) => {
  const { library } = scene;
  const rows = TEMPLATES.slice(0, library.rows.length);
  return (
    <>
      <Place {...library} name='the library' isOutside delay={100} steps={[TEMPLATE_STEP, NO_TEMPLATE_STEP]} />
      <Part steps={[TEMPLATE_STEP, NO_TEMPLATE_STEP]}>
        {rows.map((name, index) => {
          const row = (state: 'standing' | 'holds') => (
            <FolderRow {...library.rows[index]!} name={name} owner='outside' state={state} delay={250 + index * 90} />
          );
          return index === FITTING ? (
            <StepGate key={name} from={TEMPLATE_STEP} otherwise={row('standing')}>
              {row('holds')}
            </StepGate>
          ) : (
            <g key={name}>{row('standing')}</g>
          );
        })}
      </Part>
      <Part steps={[NO_TEMPLATE_STEP]}>
        <Mark x={library.none.x + 8} y={library.none.y - 5} kind='open' />
        <FigureText x={library.none.x + 24} y={library.none.y} kind='note' delay={300}>
          {NONE_NOTE}
        </FigureText>
      </Part>
    </>
  );
};

const Online = ({ scene }: SceneProps) => (
  <>
    <Place {...scene.online} name='online' isOutside delay={100} steps={[RESEARCH_STEP]} />
    <FileCard {...scene.online.docs} owner='outside' delay={300} steps={[RESEARCH_STEP]} />
  </>
);

const drawingOf = (scene: NoneUntilScene) => {
  const momentHeight = sheetHeight(scene.moment, MOMENT_LINES);
  const lines = spanOf(lineBoxes(scene.manual, MANUAL_LINES));
  const templates = spanOf(scene.library.rows.map(row => ({ ...row, height: ROW_HEIGHT })));

  return (
    <>
      <Pools pools={scene.pools} />
      <Sheet {...scene.manual} name='PROJECT.md' owner='project' lines={MANUAL_LINES} delay={100} />
      <OwnerOutline {...scene.outline} owner='project' label='conventions' delay={300} />
      <Sheet
        {...scene.moment}
        height={momentHeight}
        caps='about to'
        owner='agent'
        lines={MOMENT_LINES}
        steps={stepsFrom(FIRST_TEST_STEP, LAST_STEP)}
      />
      <Library scene={scene} />
      <User {...scene.user} delay={100} steps={[FIRST_YES_STEP, SECOND_YES_STEP]} />
      <Choice {...scene.choice} delay={500} steps={[FIRST_YES_STEP, SECOND_YES_STEP]} />
      <Online scene={scene} />
      <Flow {...scene.fromTemplate} owner='outside' delay={200} steps={[TESTING_STEP]} />
      <Added step={TESTING_STEP} box={blockBox(scene.testing)} corner={BLOCK_CORNER}>
        <Block {...scene.testing} name='testing.md' owner='project' delay={500} steps={[TESTING_STEP]} />
      </Added>
      <Flow {...scene.fromDocs} owner='outside' delay={200} steps={[RELEASE_STEP]} />
      <Added step={RELEASE_STEP} box={blockBox(scene.release)} corner={BLOCK_CORNER}>
        <Block {...scene.release} name='release.md' owner='project' delay={500} steps={[RELEASE_STEP]} />
      </Added>
      <OnArrival actor={TESTER} stop={AT_MOMENT}>
        <Flash {...lines} corner={OUTLINE_CORNER} />
      </OnArrival>
      <OnArrival actor={TESTER} stop={AT_LIBRARY}>
        <ReadSweep {...templates} corner={OUTLINE_CORNER} />
      </OnArrival>
      <OnArrival actor={TESTER} stop={TESTER_WRITES}>
        <Flash {...blockBox(scene.testing)} corner={BLOCK_CORNER} />
      </OnArrival>
      <OnArrival actor={RELEASER} stop={AT_MOMENT}>
        <Flash {...lines} corner={OUTLINE_CORNER} />
      </OnArrival>
      <OnArrival actor={RELEASER} stop={AT_LIBRARY}>
        <ReadSweep {...templates} corner={OUTLINE_CORNER} />
      </OnArrival>
      <OnArrival actor={RELEASER} stop={AT_ONLINE}>
        <ReadSweep {...docsBox(scene)} corner={OUTLINE_CORNER} />
      </OnArrival>
      <OnArrival actor={RELEASER} stop={RELEASER_WRITES}>
        <Flash {...blockBox(scene.release)} corner={BLOCK_CORNER} />
      </OnArrival>
      <Actor
        id={TESTER}
        route={scene.tester}
        stepStops={TESTER_STOPS}
        rest='stay'
        restStop={TESTER_WRITES}
        names={['a7f2']}
      />
      <Actor
        id={RELEASER}
        route={scene.releaser}
        stepStops={RELEASER_STOPS}
        rest='stay'
        restStop={RELEASER_WRITES}
        names={['3c9e']}
      />
    </>
  );
};

export const NoneUntilNeeded = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: NONE_UNTIL_SCENES.wide.width,
      height: NONE_UNTIL_SCENES.wide.height,
      drawing: drawingOf(NONE_UNTIL_SCENES.wide),
    }}
    tall={{
      width: NONE_UNTIL_SCENES.tall.width,
      height: NONE_UNTIL_SCENES.tall.height,
      drawing: drawingOf(NONE_UNTIL_SCENES.tall),
    }}
    isNarrated={false}
  />
);
