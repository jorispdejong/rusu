import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { ABSENT } from '@/figure/agent/route';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';

import { ASSISTANT, type Box, type Row, USER_LABEL, childRow, routeThrough, rowIn, straight, workSpot } from './parts';
import { PressButton } from './press-button';

const LABEL =
  'A one-off becomes a project. The idea for a booking app stands in the one-offs of orchestration, undecided, and shows on the surface with a button: make it a project. The user presses the button. An agent sets up a new project beside orchestration, booking-app, with Rusu in it. The file of the idea moves into it as its first plan. The folder projects gets a small file for it, and the surface shows its status in place of the idea.';

const SUMMARY = 'one press gives an idea a project of its own, and nothing that was found out is lost';

const STEPS: FigureStep[] = [
  { text: 'the idea is a one-off that is still undecided' },
  { text: 'the user says yes, and makes it a project' },
  { text: 'sets the project up beside orchestration, with Rusu', agent: ASSISTANT },
  { text: 'moves the file of the idea into it, as its first plan', agent: ASSISTANT },
  { text: 'adds it to projects/, and the surface shows its status', agent: ASSISTANT },
];

const IDEA_STEP = 1;
const PRESS_STEP = 2;
const SET_UP_STEP = 3;
const MOVE_STEP = 4;
const LISTED_STEP = 5;

const FIRST_ROW = 54;
const IDEA_FILE = 'booking-app.md';
const BUTTON_WIDTH = 164;

type Layout = {
  width: number;
  height: number;
  user: Point;
  presses: Bend;
  surface: Box;
  button: Point;
  folder: Box;
  oneOffs: Row;
  projects: Row;
  others: Box[];
  project: Box;
  pools: PoolSpot[];
};

const WIDE: Layout = {
  width: 940,
  height: 470,
  user: { x: 52, y: 84 },
  presses: straight({ x: 82, y: 84 }, { x: 122, y: 84 }),
  surface: { x: 130, y: 16, width: 506, height: 158 },
  button: { x: 456, y: 122 },
  folder: { x: 130, y: 212, width: 506, height: 242 },
  oneOffs: { x: 146, y: 262, width: 214 },
  projects: { x: 372, y: 262, width: 248 },
  others: [
    { x: 690, y: 16, width: 242, height: 62 },
    { x: 690, y: 96, width: 242, height: 62 },
  ],
  project: { x: 690, y: 212, width: 242, height: 242 },
  pools: [
    { at: { x: 380, y: 180 }, r: 280, colour: 'mint' },
    { at: { x: 810, y: 330 }, r: 220, colour: 'cyan', strength: 0.5 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 1104,
  user: { x: 180, y: 34 },
  presses: straight({ x: 180, y: 90 }, { x: 180, y: 124 }),
  surface: { x: 6, y: 132, width: 348, height: 158 },
  button: { x: 174, y: 238 },
  folder: { x: 6, y: 322, width: 348, height: 412 },
  oneOffs: { x: 22, y: 372, width: 316 },
  projects: { x: 22, y: 534, width: 316 },
  others: [
    { x: 6, y: 766, width: 168, height: 62 },
    { x: 186, y: 766, width: 168, height: 62 },
  ],
  project: { x: 6, y: 846, width: 348, height: 242 },
  pools: [
    { at: { x: 180, y: 300 }, r: 260, colour: 'mint' },
    { at: { x: 180, y: 940 }, r: 230, colour: 'cyan', strength: 0.5 },
  ],
};

const OTHER_NAMES = ['shop/', 'move-abroad/'];

const drawingOf = (layout: Layout) => {
  const { surface, folder, oneOffs, projects, project } = layout;
  const onSurface = rowIn(surface, FIRST_ROW);
  const idea = childRow(oneOffs, 2);
  const listed = childRow(projects, 3);
  const first = rowIn(project, FIRST_ROW);
  const plan = childRow(first, 2);
  const planRow = <FolderRow {...plan} name={IDEA_FILE} owner='project' />;

  return (
    <>
      <Pools pools={layout.pools} />
      {layout.others.map((box, index) => (
        <Place key={index} {...box} name={OTHER_NAMES[index]} delay={index * 150} steps={[IDEA_STEP]} />
      ))}
      <FolderCard {...folder} name='orchestration/' delay={200} steps={[IDEA_STEP]} />
      <FolderRow {...oneOffs} name='one-offs/' owner='project' delay={400} steps={[IDEA_STEP]} />
      <FolderRow {...projects} name='projects/' owner='project' delay={400} steps={[IDEA_STEP]} />
      <FolderRow {...childRow(projects, 1)} name='shop.md' owner='project' delay={550} steps={[IDEA_STEP]} />
      <FolderRow {...childRow(projects, 2)} name='move-abroad.md' owner='project' delay={650} steps={[IDEA_STEP]} />
      <FolderRow {...childRow(oneOffs, 1)} name='renew-passport.md' owner='project' delay={650} steps={[IDEA_STEP]} />
      <Part steps={[IDEA_STEP, PRESS_STEP, SET_UP_STEP]} until={MOVE_STEP}>
        <FolderRow {...idea} name={IDEA_FILE} owner='project' delay={550} />
      </Part>
      <Place {...surface} name='the surface' delay={500} steps={[IDEA_STEP]} />
      <Part steps={[IDEA_STEP, PRESS_STEP, SET_UP_STEP, MOVE_STEP]} until={LISTED_STEP}>
        <StepGate
          from={PRESS_STEP}
          otherwise={
            <FolderRow {...onSurface} name='a booking app' owner='user' nameKind='thing' note='undecided' delay={800} />
          }
        >
          <FolderRow {...onSurface} name='a booking app' owner='user' nameKind='thing' note='yes, do it' />
        </StepGate>
      </Part>
      <Part steps={[IDEA_STEP, PRESS_STEP]} until={SET_UP_STEP}>
        <PressButton
          {...layout.button}
          width={BUTTON_WIDTH}
          text='make it a project'
          pressedAt={PRESS_STEP}
          steps={[IDEA_STEP, PRESS_STEP]}
        />
      </Part>
      <FolderRow
        {...onSurface}
        name='booking-app/'
        owner='project'
        note='just set up'
        delay={500}
        steps={[LISTED_STEP]}
      />
      <User {...layout.user} label={USER_LABEL} steps={[PRESS_STEP]} />
      <Flow {...layout.presses} owner='user' delay={100} steps={[PRESS_STEP]} />
      <Place {...project} name='booking-app/' steps={[SET_UP_STEP]} />
      <FolderRow {...first} name='_rusu/' owner='engine' delay={300} steps={[SET_UP_STEP]} />
      <FolderRow {...childRow(first, 1)} name='PROJECT.md' owner='project' delay={450} steps={[SET_UP_STEP]} />
      <Part steps={[MOVE_STEP]}>
        <StepGate at={[MOVE_STEP]} otherwise={planRow}>
          <Travel from={idea} to={plan} delay={200}>
            {planRow}
          </Travel>
        </StepGate>
      </Part>
      <FolderRow {...listed} name={IDEA_FILE} owner='project' steps={[LISTED_STEP]} />
      <Actor
        id={ASSISTANT}
        route={routeThrough({ x: folder.x - 40, y: folder.y + 20 }, [
          { x: folder.x + folder.width - 30, y: folder.y + 10 },
          { x: project.x + project.width - 30, y: project.y + 30 },
          workSpot(childRow(first, 1)),
          workSpot(listed),
        ])}
        stepStops={[ABSENT, 0, 1, 2, 3]}
        rest='stay'
        restStop={3}
        names={[ASSISTANT]}
        delay={0}
      />
    </>
  );
};

export const BecomesAProject = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
