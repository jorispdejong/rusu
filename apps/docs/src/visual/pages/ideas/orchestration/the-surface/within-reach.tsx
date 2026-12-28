import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Wall } from '@/figure/drawings/wall';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import {
  ASSISTANT,
  childRow,
  routeThrough,
  rowIn,
  stopsFrom,
  straight,
  workSpot,
} from '@/visual/pages/ideas/orchestration/parts';

const LABEL =
  'Your machine, within reach. Your machine holds the folder orchestration, with an agent in it, and the app surface runs inside that folder. Your phone is somewhere else. Tailscale puts the two in one private network. The phone opens the surface that runs on the machine. Anyone else stands outside the network, and their way to it ends at a wall.';

const SUMMARY = 'the surface runs on your machine, and only your own devices reach it';

const STEPS: FigureStep[] = [
  { text: 'the surface runs on your machine, in the folder of orchestration' },
  { text: 'your phone is somewhere else' },
  { text: 'Tailscale puts the two in one private network' },
  { text: 'the phone opens the surface on your machine' },
  { text: 'anyone else stays outside' },
];

const MACHINE_STEP = 1;
const PHONE_STEP = 2;
const NETWORK_STEP = 3;
const OPEN_STEP = 4;
const OUTSIDE_STEP = 5;

const FIRST_ROW = 54;
const WALL_REACH = 62;

type Layout = {
  width: number;
  height: number;
  network: Box;
  machine: Box;
  phone: Box;
  stranger: Box;
  opens: Bend;
  tries: Bend;
  wall: string;
  pools: PoolSpot[];
};

const WIDE: Layout = {
  width: 940,
  height: 284,
  network: { x: 8, y: 16, width: 660, height: 250 },
  machine: { x: 32, y: 78, width: 282, height: 164 },
  phone: { x: 400, y: 78, width: 244, height: 164 },
  stranger: { x: 766, y: 131, width: 150, height: 58 },
  opens: straight({ x: 322, y: 160 }, { x: 392, y: 160 }),
  tries: straight({ x: 758, y: 160 }, { x: 706, y: 160 }),
  wall: 'translate(690 160)',
  pools: [
    { at: { x: 330, y: 140 }, r: 270, colour: 'mint' },
    { at: { x: 560, y: 220 }, r: 220, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 620,
  network: { x: 6, y: 16, width: 348, height: 440 },
  machine: { x: 24, y: 72, width: 312, height: 160 },
  phone: { x: 24, y: 310, width: 312, height: 120 },
  stranger: { x: 105, y: 548, width: 150, height: 58 },
  opens: straight({ x: 180, y: 240 }, { x: 180, y: 302 }),
  tries: straight({ x: 180, y: 540 }, { x: 180, y: 494 }),
  wall: 'translate(180 478) rotate(90)',
  pools: [
    { at: { x: 180, y: 170 }, r: 230, colour: 'mint' },
    { at: { x: 190, y: 400 }, r: 220, colour: 'cyan' },
  ],
};

const drawingOf = (layout: Layout) => {
  const { machine, phone } = layout;
  const folder = rowIn(machine, FIRST_ROW);
  const app = childRow(folder, 1);
  const opened = rowIn(phone, FIRST_ROW);

  return (
    <>
      <Pools pools={layout.pools} />
      <Place {...layout.network} name='Tailscale, your private network' steps={[NETWORK_STEP]} />
      <Place {...machine} name='your machine' steps={[MACHINE_STEP]} />
      <FolderRow {...folder} name='orchestration/' owner='project' delay={200} steps={[MACHINE_STEP]} />
      <FolderRow {...app} name='surface/' owner='project' delay={400} steps={[MACHINE_STEP]} />
      <Place {...phone} name='your phone' steps={[PHONE_STEP]} />
      <Flow {...layout.opens} owner='project' steps={[OPEN_STEP]} />
      <Part steps={[OPEN_STEP]}>
        <Travel from={app} to={opened} delay={300}>
          <FolderRow {...opened} name='the surface' owner='project' nameKind='thing' />
        </Travel>
      </Part>
      <Place {...layout.stranger} name='anyone else' isOutside steps={[OUTSIDE_STEP]} />
      <Flow {...layout.tries} owner='outside' delay={300} steps={[OUTSIDE_STEP]} />
      <g transform={layout.wall}>
        <Wall x={0} top={-WALL_REACH} bottom={WALL_REACH} delay={300} steps={[OUTSIDE_STEP]} />
      </g>
      <Actor
        id={ASSISTANT}
        route={routeThrough({ x: machine.x - 20, y: folder.y }, [workSpot(folder)])}
        stepStops={stopsFrom(STEPS.length, MACHINE_STEP)}
        rest='stay'
        restStop={0}
        delay={0}
      />
    </>
  );
};

export const WithinReach = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
