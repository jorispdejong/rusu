import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { Choice } from '@/figure/drawings/choice';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import {
  type Box,
  type Row,
  USER_LABEL,
  childRow,
  routeThrough,
  rowBelow,
  rowIn,
  stopsFrom,
  straight,
  workSpot,
} from '@/visual/pages/thoughts-in-progress/orchestration/parts';

const LABEL =
  'You answer from anywhere. Your machine at home holds the project move-abroad, with an agent in it, and the surface. Your phone is with you and shows the same surface, which says that the visa is in. The agent has a question: move in on 1 June? It goes onto the surface, and it shows on your phone, where yes is recommended. You answer yes. The answer goes into the project on your machine, where the plan is settled, and the question leaves the surface and the phone.';

const SUMMARY = 'a question at home reaches you on your phone, and your answer goes back into the project';

const WORKER = '3c9e';

const STEPS: FigureStep[] = [
  { text: 'your phone shows the same surface as your machine at home' },
  { text: 'has a question, and it goes onto the surface', agent: WORKER },
  { text: 'the question shows on your phone' },
  { text: 'you answer it there' },
  { text: 'the answer goes into the project, and the question is gone everywhere' },
];

const HOME_STEP = 1;
const QUESTION_STEP = 2;
const PHONE_STEP = 3;
const ANSWER_STEP = 4;
const SETTLED_STEP = 5;

const FIRST_ROW = 54;
const STATUS = 'visa is in';
const QUESTION = 'move in on 1 June?';
const ANSWER = 'move in on 1 June';

type Layout = {
  width: number;
  height: number;
  machine: Box;
  project: Box;
  surface: Box;
  phone: Box;
  user: Point;
  recommends: Point;
  choice: Point;
  raises: Bend;
  reaches: Bend;
  returns: Bend;
  pools: PoolSpot[];
};

const WIDE: Layout = {
  width: 940,
  height: 318,
  machine: { x: 8, y: 16, width: 572, height: 286 },
  project: { x: 28, y: 76, width: 244, height: 204 },
  surface: { x: 316, y: 76, width: 244, height: 204 },
  phone: { x: 644, y: 76, width: 236, height: 204 },
  user: { x: 912, y: 160 },
  recommends: { x: 664, y: 247 },
  choice: { x: 772, y: 226 },
  raises: straight({ x: 278, y: 170 }, { x: 310, y: 170 }),
  reaches: straight({ x: 566, y: 170 }, { x: 636, y: 170 }),
  returns: straight({ x: 636, y: 240 }, { x: 566, y: 240 }),
  pools: [
    { at: { x: 660, y: 130 }, r: 260, colour: 'mint' },
    { at: { x: 200, y: 210 }, r: 230, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 862,
  machine: { x: 6, y: 16, width: 348, height: 470 },
  project: { x: 22, y: 68, width: 316, height: 204 },
  surface: { x: 22, y: 310, width: 316, height: 158 },
  phone: { x: 22, y: 554, width: 316, height: 204 },
  user: { x: 180, y: 798 },
  recommends: { x: 42, y: 725 },
  choice: { x: 230, y: 704 },
  raises: straight({ x: 180, y: 277 }, { x: 180, y: 304 }),
  reaches: straight({ x: 160, y: 494 }, { x: 160, y: 546 }),
  returns: straight({ x: 200, y: 546 }, { x: 200, y: 494 }),
  pools: [
    { at: { x: 180, y: 650 }, r: 240, colour: 'mint' },
    { at: { x: 180, y: 200 }, r: 230, colour: 'cyan' },
  ],
};

interface ArrivingQuestionProps {
  from: Row;
  to: Row;
  arrivesAt: number;
}

const ArrivingQuestion = ({ from, to, arrivesAt }: ArrivingQuestionProps) => {
  const standing = <FolderRow {...to} name={QUESTION} owner='agent' nameKind='thing' />;
  const steps = [QUESTION_STEP, PHONE_STEP, ANSWER_STEP].filter(step => step >= arrivesAt);

  return (
    <Part steps={steps} until={SETTLED_STEP}>
      <StepGate at={[arrivesAt]} otherwise={standing}>
        <Travel from={from} to={to} delay={300}>
          {standing}
        </Travel>
      </StepGate>
    </Part>
  );
};

const drawingOf = (layout: Layout) => {
  const { machine, project, surface, phone } = layout;
  const first = rowIn(project, FIRST_ROW);
  const plan = rowBelow(first, 1);
  const outcome = childRow(first, 2);
  const surfaceStatus = rowIn(surface, FIRST_ROW);
  const phoneStatus = rowIn(phone, FIRST_ROW);
  const onSurface = rowBelow(surfaceStatus, 1);
  const onPhone = rowBelow(phoneStatus, 1);
  const openPlan = <FolderRow {...plan} name='find-a-home.md' owner='project' />;

  return (
    <>
      <Pools pools={layout.pools} />
      <Place {...machine} name='your machine, at home' steps={[HOME_STEP]} />
      <Place {...project} name='move-abroad/' delay={150} steps={[HOME_STEP]} />
      <FolderRow {...first} name='_rusu/' owner='engine' delay={300} steps={[HOME_STEP]} />
      <Part steps={[HOME_STEP, SETTLED_STEP]}>
        <StepGate from={SETTLED_STEP} otherwise={openPlan}>
          <FolderRow {...plan} name='find-a-home.md' owner='project' state='holds' />
        </StepGate>
      </Part>
      <Place {...surface} name='the surface' delay={300} steps={[HOME_STEP]} />
      <Place {...phone} name='your phone' delay={600} steps={[HOME_STEP]} />
      {[surfaceStatus, phoneStatus].map(row => (
        <FolderRow
          key={row.y + row.x}
          {...row}
          name={STATUS}
          owner='project'
          nameKind='thing'
          delay={800}
          steps={[HOME_STEP]}
        />
      ))}
      <User {...layout.user} label={USER_LABEL} delay={700} steps={[HOME_STEP]} />
      <Flow {...layout.raises} owner='agent' steps={[QUESTION_STEP]} />
      <ArrivingQuestion from={plan} to={onSurface} arrivesAt={QUESTION_STEP} />
      <Flow {...layout.reaches} owner='agent' steps={[PHONE_STEP]} />
      <ArrivingQuestion from={onSurface} to={onPhone} arrivesAt={PHONE_STEP} />
      <Part steps={[ANSWER_STEP]} until={SETTLED_STEP}>
        <FigureText {...layout.recommends} kind='note' delay={150}>
          recommended
        </FigureText>
        <Choice {...layout.choice} delay={900} />
      </Part>
      <Flow {...layout.returns} owner='user' steps={[SETTLED_STEP]} />
      <Part steps={[SETTLED_STEP]}>
        <Travel from={onPhone} to={outcome} delay={300}>
          <FolderRow {...outcome} name={ANSWER} owner='user' nameKind='thing' />
        </Travel>
      </Part>
      <Actor
        id={WORKER}
        route={routeThrough({ x: project.x - 20, y: first.y }, [workSpot(first)])}
        stepStops={stopsFrom(STEPS.length, HOME_STEP)}
        rest='stay'
        restStop={0}
        names={[WORKER]}
        delay={0}
      />
    </>
  );
};

export const AnswerFromAnywhere = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
