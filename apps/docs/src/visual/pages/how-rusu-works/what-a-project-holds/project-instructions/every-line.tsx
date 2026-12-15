import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Leg, type Route } from '@/figure/agent/route';
import { ReadSweep } from '@/figure/drawings/effects';
import { Pool, type PoolColour } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { type LineBox, SHEET_HEAD, lineBoxes, sheetHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { OWNER_COLOUR } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

const LABEL =
  'Every agent reads every line. PROJECT.md is read by every agent, in every session. A convention, testing.md, is read only by an agent that tests a flow. The plan of a part, refunds.md, is read only by an agent that works on refunds. Agent a7f2 has three rules to write down. Any agent can break the rule that work is committed on main, so it goes into PROJECT.md. The rule that tests run on a fresh database matters only to testing, so it goes into testing.md. The fact that refunds go back to the card is about refunds only, so it goes into the plan of refunds. Then agent after agent arrives. Each reads PROJECT.md, and then only what its own work needs.';

const SUMMARY = 'every agent reads all of PROJECT.md, so it holds only what the whole project holds to';

const STEPS: FigureStep[] = [
  { text: 'PROJECT.md is read by every agent, in every session' },
  { text: 'a convention is read only by an agent that does its kind of work' },
  { text: 'the plan of a part is read only by an agent that works on that part' },
  { agent: 'a7f2', text: 'has three rules to write down' },
  { agent: 'a7f2', text: 'any agent can break this one, so it goes into PROJECT.md' },
  { agent: 'a7f2', text: 'this one is for testing only, so it goes into testing.md' },
  { agent: 'a7f2', text: 'this one is about refunds only, so it goes into the plan of refunds' },
];

const NOTE_STEP = 4;

type Home = { name: string; caps?: string; reader: string; shownAt: number; rule: string; landsAt: number };

const HOMES: Home[] = [
  { name: 'PROJECT.md', reader: 'read in every session', shownAt: 1, rule: 'work is committed on main', landsAt: 5 },
  {
    name: 'testing.md',
    caps: 'convention',
    reader: 'read when testing a flow',
    shownAt: 2,
    rule: 'tests run on a fresh database',
    landsAt: 6,
  },
  {
    name: 'refunds.md',
    caps: 'plan',
    reader: 'read for work on refunds',
    shownAt: 3,
    rule: 'refunds go back to the card',
    landsAt: 7,
  },
];

const NOTE_LINES: SheetLine[] = HOMES.map(home => ({
  text: home.rule,
  state: 'struck',
  change: { step: home.landsAt, before: { text: home.rule } },
}));

const WRITER = 'writer';
const AT_NOTE = 0;
const WRITER_STOPS = [ABSENT, ABSENT, ABSENT, AT_NOTE, AT_NOTE, AT_NOTE, AT_NOTE];
const NO_STOPS = WRITER_STOPS.map(() => ABSENT);

const TESTER = 'tester';
const REFUNDER = 'refunder';
const AT_PROJECT = 0;
const AT_OWN_WORK = 1;
const READERS = [
  { id: TESTER, names: ['3c9e', '9b05'], home: 1 },
  { id: REFUNDER, names: ['e41b', '5d10'], home: 2 },
];

const SLOT_HEIGHT = 39;
const SLOT_INSET = 16;
const SLOT_GAP = 10;
const SHEET_FOOT = 14;
const HOME_HEIGHT = SHEET_HEAD + SLOT_GAP + SLOT_HEIGHT + SHEET_FOOT;
const READER_DROP = 26;
const SHEET_CORNER = 20;
const RULE_BASELINE = 24;
const RULE_DOT = 13;
const RULE_TEXT = 26;

type Scene = {
  width: number;
  height: number;
  note: { x: number; y: number; width: number };
  homes: Box[];
  writer: { from: Point; stand: Leg };
  readers: Route[];
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const homeBox = (x: number, y: number, width: number): Box => ({ x, y, width, height: HOME_HEIGHT });

const slotOf = (home: Box): Box => ({
  x: home.x + SLOT_INSET,
  y: home.y + SHEET_HEAD + SLOT_GAP,
  width: home.width - SLOT_INSET * 2,
  height: SLOT_HEIGHT,
});

const noteBoxesOf = (scene: Scene): LineBox[] => lineBoxes({ ...scene.note, isNote: true }, NOTE_LINES);

const WIDE_HOME_Y = 204;
const WIDE_READER_Y = WIDE_HOME_Y - 30;

const WIDE: Scene = {
  width: 940,
  height: WIDE_HOME_Y + HOME_HEIGHT + READER_DROP + 22,
  note: { x: 320, y: 16, width: 300 },
  homes: [30, 340, 650].map(x => homeBox(x, WIDE_HOME_Y, 260)),
  writer: { from: { x: -40, y: 60 }, stand: { to: { x: 290, y: 52 }, tag: 'left' } },
  readers: [
    {
      from: { x: -40, y: WIDE_READER_Y },
      legs: [
        { to: { x: 110, y: WIDE_READER_Y }, tag: 'above' },
        { to: { x: 470, y: WIDE_READER_Y }, tag: 'above' },
      ],
      exit: { x: 200, y: -40 },
      exitVia: { x: 300, y: 160 },
    },
    {
      from: { x: -40, y: WIDE_READER_Y },
      legs: [
        { to: { x: 210, y: WIDE_READER_Y }, tag: 'above' },
        { to: { x: 780, y: WIDE_READER_Y }, tag: 'above' },
      ],
      exit: { x: 990, y: WIDE_READER_Y },
    },
  ],
  pools: [
    { at: { x: 470, y: 90 }, r: 200, colour: 'mint' },
    { at: { x: 470, y: 280 }, r: 300, colour: 'cyan' },
  ],
};

const TALL_HOME_TOP = 168;
const TALL_HOME_STRIDE = HOME_HEIGHT + READER_DROP + 30;

const TALL: Scene = {
  width: 360,
  height: TALL_HOME_TOP + TALL_HOME_STRIDE * 3 - 12,
  note: { x: 60, y: 14, width: 288 },
  homes: [0, 1, 2].map(order => homeBox(12, TALL_HOME_TOP + order * TALL_HOME_STRIDE, 336)),
  writer: { from: { x: -40, y: 120 }, stand: { to: { x: 30, y: 44 }, tag: 'below' } },
  readers: [1, 2].map(home => ({
    from: { x: 400, y: TALL_HOME_TOP - 18 },
    legs: [
      { to: { x: home === 1 ? 326 : 270, y: TALL_HOME_TOP - 18 }, tag: 'left' as const },
      { to: { x: 326, y: TALL_HOME_TOP - 18 + home * TALL_HOME_STRIDE }, tag: 'left' as const },
    ],
    exit: { x: 400, y: TALL_HOME_TOP + 40 + home * TALL_HOME_STRIDE },
  })),
  pools: [
    { at: { x: 180, y: 110 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 480 }, r: 300, colour: 'cyan' },
  ],
};

const writerRoute = (scene: Scene): Route => ({ from: scene.writer.from, legs: [scene.writer.stand] });

const RuleLine = ({ box, text }: { box: Box; text: string }) => (
  <g>
    <rect {...box} rx='11' className='fill-cyan/[0.09] stroke-cyan/40' strokeWidth='1' />
    <circle cx={box.x + RULE_DOT} cy={box.y + box.height / 2} r='3' fill={OWNER_COLOUR.project} />
    <text x={box.x + RULE_TEXT} y={box.y + RULE_BASELINE} className='fill-ink font-text text-[14px] font-medium'>
      {text}
    </text>
  </g>
);

const drawingOf = (scene: Scene) => {
  const noteBoxes = noteBoxesOf(scene);
  const noteHeight = sheetHeight({ ...scene.note, isNote: true }, NOTE_LINES);

  return (
    <>
      {scene.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      {HOMES.map((home, index) => {
        const box = scene.homes[index]!;
        const slot = slotOf(box);
        const from = noteBoxes[index]!;
        return (
          <g key={home.name}>
            <Sheet
              {...box}
              name={home.name}
              note={home.caps}
              owner='project'
              delay={100}
              steps={[home.shownAt, home.landsAt]}
            />
            <Part steps={[home.shownAt, home.landsAt]}>
              <FigureText
                x={box.x + box.width / 2}
                y={box.y + box.height + READER_DROP}
                kind='note'
                anchor='middle'
                delay={350}
              >
                {home.reader}
              </FigureText>
            </Part>
            <Part steps={[home.landsAt]}>
              <Travel from={{ x: from.x, y: from.y }} to={{ x: slot.x, y: slot.y }} delay={200}>
                <RuleLine box={slot} text={home.rule} />
              </Travel>
            </Part>
          </g>
        );
      })}
      <Sheet
        {...scene.note}
        height={noteHeight}
        caps='to write down'
        owner='agent'
        lines={NOTE_LINES}
        steps={[NOTE_STEP, 5, 6, 7]}
      />
      <Actor
        id={WRITER}
        route={writerRoute(scene)}
        stepStops={WRITER_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
      {READERS.map((reader, order) => (
        <g key={reader.id}>
          <OnArrival actor={reader.id} stop={AT_PROJECT}>
            <ReadSweep {...scene.homes[0]!} corner={SHEET_CORNER} />
          </OnArrival>
          <OnArrival actor={reader.id} stop={AT_OWN_WORK}>
            <ReadSweep {...scene.homes[reader.home]!} corner={SHEET_CORNER} />
          </OnArrival>
          <Actor id={reader.id} route={scene.readers[order]!} stepStops={NO_STOPS} names={reader.names} />
        </g>
      ))}
    </>
  );
};

export const EveryLine = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
