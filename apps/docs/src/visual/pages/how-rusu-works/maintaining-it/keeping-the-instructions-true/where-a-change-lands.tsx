import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import type { Owner } from '@/figure/owner';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { Travel } from '@/figure/travel';
import { Added } from '@/visual/pages/how-rusu-works/added';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

import { RULE_GAP, RULE_HEIGHT, RuleRow, ruleBox } from './rule-row';

const LABEL =
  'Where a change lands. Three files of the instructions stand side by side, each with who reads it. PROJECT.md is read by every agent, in every session. testing.md, a convention, is read by an agent that tests. USER.md of user A is read by the agents of user A. A subagent of self-maintenance places three statements, each where the agent who needs it already reads. Work goes on main lands in PROJECT.md. Refunds use the test card lands in testing.md. Answer in short lines lands in USER.md of user A. An agent that tests refunds reads PROJECT.md, which leads it to testing.md, and finds both statements where it already reads. Agent after agent does the same.';

const SUMMARY = 'a statement lives where the agent who needs it already reads';

const STEPS: FigureStep[] = [
  { text: 'where a statement lives decides who reads it' },
  { text: 'every agent needs it, in every session, so it lands in PROJECT.md' },
  { text: 'only an agent that tests needs it, so it lands in testing.md' },
  { text: 'it holds for user A only, so it lands in USER.md of user A' },
  { agent: 'e41b', text: 'tests refunds, and reads PROJECT.md, which leads it on' },
  { agent: 'e41b', text: 'reads testing.md, and finds what it needs where it already reads' },
];

const FILES_STEP = 1;
const PROJECT_STEP = 2;
const TESTING_STEP = 3;
const USER_STEP = 4;
const READ_PROJECT_STEP = 5;
const READ_TESTING_STEP = 6;

const KEEPER = 'keeper';
const READER = 'reader';
const AT_PROJECT = 0;
const AT_TESTING = 1;

const stopsOf = (stops: Record<number, number>): number[] => STEPS.map((_, index) => stops[index + 1] ?? ABSENT);

const KEEPER_STOPS = stopsOf({
  [PROJECT_STEP]: 0,
  [TESTING_STEP]: 0,
  [USER_STEP]: 0,
  [READ_PROJECT_STEP]: 0,
  [READ_TESTING_STEP]: 0,
});
const READER_STOPS = stopsOf({ [READ_PROJECT_STEP]: AT_PROJECT, [READ_TESTING_STEP]: AT_TESTING });

const SHEET_HEIGHT = 160;
const FIRST_RULE = 60;
const NEW_RULE = FIRST_RULE + RULE_HEIGHT + RULE_GAP;
const READER_DROP = 26;

type FileId = 'project' | 'testing' | 'user';

type Destination = {
  id: FileId;
  name: string;
  owner: Owner;
  note?: string;
  standing: string;
  reader: string;
  statement: string;
  step: number;
};

const FILES: Destination[] = [
  {
    id: 'project',
    name: 'PROJECT.md',
    owner: 'project',
    standing: 'payments run in euros',
    reader: 'every agent, every session',
    statement: 'work goes on main',
    step: PROJECT_STEP,
  },
  {
    id: 'testing',
    name: 'testing.md',
    owner: 'project',
    standing: 'payments use the sandbox',
    reader: 'an agent that tests',
    statement: 'refunds use the test card',
    step: TESTING_STEP,
  },
  {
    id: 'user',
    name: 'USER.md',
    owner: 'user',
    note: 'user A',
    standing: 'test user: a',
    reader: 'the agents of user A',
    statement: 'answer in short lines',
    step: USER_STEP,
  },
];

type Layout = {
  width: number;
  height: number;
  sheets: Record<FileId, Box>;
  start: Point;
  keeper: Route;
  reader: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const sheetAt = (x: number, y: number, width: number): Box => ({ x, y, width, height: SHEET_HEIGHT });

const WIDE: Layout = {
  width: 940,
  height: 334,
  sheets: {
    project: sheetAt(160, 74, 248),
    testing: sheetAt(416, 74, 248),
    user: sheetAt(672, 74, 248),
  },
  start: { x: 58, y: 14 },
  keeper: { from: { x: -40, y: 60 }, legs: [{ to: { x: 34, y: 34 }, tag: 'below' }] },
  reader: {
    from: { x: 160, y: 380 },
    legs: [
      { to: { x: 284, y: 300 }, via: { x: 200, y: 330 }, tag: 'right' },
      { to: { x: 540, y: 300 }, via: { x: 412, y: 326 }, tag: 'right' },
    ],
    exit: { x: 700, y: 380 },
    exitVia: { x: 640, y: 330 },
  },
  pools: [
    { at: { x: 400, y: 160 }, r: 260, colour: 'cyan' },
    { at: { x: 800, y: 150 }, r: 160, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 724,
  sheets: {
    project: sheetAt(14, 74, 300),
    testing: sheetAt(14, 296, 300),
    user: sheetAt(14, 518, 300),
  },
  start: { x: 46, y: 14 },
  keeper: { from: { x: -40, y: 60 }, legs: [{ to: { x: 22, y: 34 }, tag: 'below' }] },
  reader: {
    from: { x: 420, y: 120 },
    legs: [
      { to: { x: 337, y: 154 }, tag: 'above' },
      { to: { x: 337, y: 376 }, via: { x: 356, y: 266 }, tag: 'above' },
    ],
    exit: { x: 420, y: 470 },
    exitVia: { x: 370, y: 440 },
  },
  pools: [
    { at: { x: 180, y: 300 }, r: 240, colour: 'cyan' },
    { at: { x: 180, y: 600 }, r: 160, colour: 'mint' },
  ],
};

interface LandingProps {
  file: Destination;
  sheet: Box;
  start: Point;
}

const Landing = ({ file, sheet, start }: LandingProps) => {
  const box = ruleBox(sheet, NEW_RULE);
  const row = <RuleRow box={box} owner={file.owner} text={file.statement} />;

  return (
    <Part steps={[file.step]}>
      <Added step={file.step} box={box} corner={11}>
        <StepGate at={[file.step]} otherwise={row}>
          <Travel from={start} to={box} delay={350}>
            {row}
          </Travel>
        </StepGate>
      </Added>
    </Part>
  );
};

const drawingOf = (layout: Layout) => (
  <>
    {layout.pools.map(pool => (
      <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
    ))}
    {FILES.map((file, index) => {
      const sheet = layout.sheets[file.id];
      return (
        <Part key={file.id} steps={[FILES_STEP]}>
          <Sheet
            {...sheet}
            name={file.name}
            note={file.note}
            owner={file.owner}
            lines={[{ text: file.standing }]}
            delay={100 + index * 150}
          />
          <FigureText
            x={sheet.x + sheet.width / 2}
            y={sheet.y + sheet.height + READER_DROP}
            kind='note'
            anchor='middle'
            delay={500 + index * 150}
          >
            {file.reader}
          </FigureText>
        </Part>
      );
    })}
    {FILES.map(file => (
      <Landing key={file.id} file={file} sheet={layout.sheets[file.id]} start={layout.start} />
    ))}
    <OnArrival actor={READER} stop={AT_PROJECT}>
      <ReadSweep {...layout.sheets.project} corner={20} />
    </OnArrival>
    <OnArrival actor={READER} stop={AT_TESTING}>
      <ReadSweep {...layout.sheets.testing} corner={20} />
    </OnArrival>
    <Actor
      id={KEEPER}
      route={layout.keeper}
      stepStops={KEEPER_STOPS}
      rest='stay'
      restStop={0}
      names={['8c21']}
      size='subagent'
    />
    <Actor id={READER} route={layout.reader} stepStops={READER_STOPS} names={['e41b', '9b05', 'c2d7', '51fa']} />
  </>
);

export const WhereAChangeLands = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
