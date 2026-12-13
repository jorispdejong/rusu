import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { Flash, PopCheck, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Flow } from '@/figure/flow';
import { HoldsCheck } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import type { FigureStep } from '@/figure/step-rail';
import { monoWidth } from '@/figure/text-width';

import { type Phase, StepPhases } from './step-phases';

const LABEL =
  'One place per fact. The fact that payouts run every Monday lives in one plan, payouts.md, whose coverage holds the code that carries it, src/payout.ts. Two other plans, refunds.md and checkout.md, need the fact, and each holds a link to payouts.md instead of the fact. A commit moves payouts to Friday in src/payout.ts. Coverage flags the one plan that states the fact, and only that plan. An agent rewrites the fact there, once. Every link now leads to Friday, so an agent that follows the link in refunds.md reads the new fact.';

const SUMMARY = 'a fact lives in the plan whose code carries it; every other plan links there';

const STEPS: FigureStep[] = [
  { text: 'the fact lives in payouts.md, whose coverage holds src/payout.ts' },
  { text: 'refunds.md and checkout.md need it, and link to it' },
  { text: 'a commit moved payouts to Friday in src/payout.ts' },
  { text: 'coverage flagged payouts.md, the one plan that states it' },
  { agent: 'a7f2', text: 'rewrote the fact, once, in its one place' },
  { agent: 'a7f2', text: 'followed the link in refunds.md, and read Friday' },
];

const STEP_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, 0, 1];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

const CHANGED_AT = 3;
const FLAGGED_AT = 4;
const REWRITTEN_AT = 5;

const HOME_HEIGHT = 128;
const CODE_HEIGHT = 92;
const LINKER_HEIGHT = 112;
const CODE_SIZE = 14;
const DAY_SIZE = 17;
const CODE_PREFIX = 'PAYOUT_DAY = ';

type Box = { x: number; y: number; width: number; height: number };

type Linker = { name: string; box: Box; link: Point; check: Point };

type Layout = {
  width: number;
  height: number;
  home: Box;
  code: Box;
  covers: { from: Point; to: Point; label: Point };
  flag: { from: Point; to: Point; via: Point };
  linkers: Linker[];
  links: Array<{ from: Point; to: Point; via: Point }>;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const box = (x: number, y: number, width: number, height: number): Box => ({ x, y, width, height });

const WIDE_HOME = box(330, 150, 280, HOME_HEIGHT);
const WIDE_CODE = box(330, 14, 280, CODE_HEIGHT);

const WIDE: Layout = {
  width: 940,
  height: 400,
  home: WIDE_HOME,
  code: WIDE_CODE,
  covers: { from: { x: 470, y: 150 }, to: { x: 470, y: 108 }, label: { x: 484, y: 134 } },
  flag: { from: { x: 612, y: 64 }, to: { x: 612, y: 190 }, via: { x: 660, y: 128 } },
  linkers: [
    { name: 'refunds.md', box: box(40, 254, 240, LINKER_HEIGHT), link: { x: 148, y: 336 }, check: { x: 258, y: 331 } },
    {
      name: 'checkout.md',
      box: box(660, 254, 240, LINKER_HEIGHT),
      link: { x: 776, y: 336 },
      check: { x: 876, y: 331 },
    },
  ],
  links: [
    { from: { x: 230, y: 254 }, to: { x: 330, y: 214 }, via: { x: 240, y: 214 } },
    { from: { x: 710, y: 254 }, to: { x: 610, y: 240 }, via: { x: 700, y: 236 } },
  ],
  route: {
    from: { x: -50, y: 200 },
    legs: [
      { to: { x: 306, y: 250 }, via: { x: 150, y: 200 }, tag: 'left' },
      { to: { x: 60, y: 236 }, via: { x: 120, y: 160 }, tag: 'right' },
    ],
    exit: { x: -50, y: 300 },
    exitVia: { x: 20, y: 380 },
  },
  pools: [
    { at: { x: 470, y: 200 }, r: 300, colour: 'mint' },
    { at: { x: 470, y: 60 }, r: 200, colour: 'cyan' },
  ],
};

const TALL_CODE = box(22, 16, 316, CODE_HEIGHT);
const TALL_HOME = box(22, 156, 316, HOME_HEIGHT);

const TALL: Layout = {
  width: 360,
  height: 520,
  home: TALL_HOME,
  code: TALL_CODE,
  covers: { from: { x: 180, y: 156 }, to: { x: 180, y: 110 }, label: { x: 194, y: 138 } },
  flag: { from: { x: 300, y: 110 }, to: { x: 300, y: 174 }, via: { x: 320, y: 140 } },
  linkers: [
    { name: 'refunds.md', box: box(22, 344, 150, 128), link: { x: 46, y: 448 }, check: { x: 146, y: 443 } },
    { name: 'checkout.md', box: box(188, 344, 150, 128), link: { x: 212, y: 448 }, check: { x: 312, y: 443 } },
  ],
  links: [
    { from: { x: 97, y: 344 }, to: { x: 120, y: 286 }, via: { x: 100, y: 300 } },
    { from: { x: 263, y: 344 }, to: { x: 240, y: 286 }, via: { x: 260, y: 300 } },
  ],
  route: {
    from: { x: 420, y: 230 },
    legs: [
      { to: { x: 300, y: 254 }, via: { x: 380, y: 260 }, tag: 'above' },
      { to: { x: 146, y: 494 }, via: { x: 200, y: 520 }, tag: 'right' },
    ],
    exit: { x: -40, y: 520 },
    exitVia: { x: 40, y: 540 },
  },
  pools: [
    { at: { x: 180, y: 200 }, r: 240, colour: 'mint' },
    { at: { x: 180, y: 420 }, r: 200, colour: 'cyan' },
  ],
};

const dayAt = (home: Box): Point => ({ x: home.x + 26, y: home.y + 110 });

const dayText = (spot: Point, day: string) => (
  <text x={spot.x} y={spot.y} className='fill-ink font-display font-semibold' style={{ fontSize: DAY_SIZE }}>
    {day}
  </text>
);

const dayPhases = (home: Box): Phase[] => {
  const spot = dayAt(home);
  return [
    { from: 1, still: dayText(spot, 'Monday') },
    {
      from: REWRITTEN_AT,
      still: dayText(spot, 'Friday'),
      acted: (
        <Rewrite
          {...spot}
          before='Monday'
          after='Friday'
          size={DAY_SIZE}
          look='text'
          delay={200}
          className='font-display font-semibold'
        />
      ),
    },
  ];
};

const valueAt = (code: Box): Point => ({ x: code.x + 26 + monoWidth(CODE_PREFIX, CODE_SIZE), y: code.y + 74 });

const valueText = (spot: Point, value: string) => (
  <text x={spot.x} y={spot.y} className='fill-ink font-code font-medium' style={{ fontSize: CODE_SIZE }}>
    {value}
  </text>
);

const valuePhases = (code: Box): Phase[] => {
  const spot = valueAt(code);
  return [
    { from: 1, still: valueText(spot, "'monday'") },
    {
      from: CHANGED_AT,
      still: valueText(spot, "'friday'"),
      acted: <Rewrite {...spot} before="'monday'" after="'friday'" size={CODE_SIZE} delay={300} />,
    },
  ];
};

interface HomeProps {
  home: Box;
}

const Home = ({ home }: HomeProps) => (
  <Sheet {...home} name='payouts.md' owner='project' hasGlow delay={200} steps={[1, REWRITTEN_AT]}>
    <FigureText x={home.x + 26} y={home.y + 82} kind='note' delay={400}>
      payouts run every
    </FigureText>
    <StepPhases phases={dayPhases(home)} />
  </Sheet>
);

interface CodeProps {
  code: Box;
}

const Code = ({ code }: CodeProps) => (
  <Sheet {...code} name='src/payout.ts' owner='project' delay={300} steps={[1, CHANGED_AT]}>
    <text x={code.x + 26} y={code.y + 74} className='fill-ink/60 font-code font-medium' style={{ fontSize: CODE_SIZE }}>
      {CODE_PREFIX}
    </text>
    <StepPhases phases={valuePhases(code)} />
  </Sheet>
);

interface LinkerSheetProps {
  linker: Linker;
  delay: number;
}

const LinkerSheet = ({ linker, delay }: LinkerSheetProps) => {
  const isStacked = linker.box.width < 200;
  const label = { x: linker.box.x + 24, y: isStacked ? linker.box.y + 80 : linker.link.y };

  return (
    <Sheet {...linker.box} name={linker.name} owner='project' delay={delay}>
      <FigureText x={label.x} y={label.y} kind='note' delay={delay + 200}>
        payout day:
      </FigureText>
      <FigureText
        x={linker.link.x}
        y={linker.link.y}
        kind='mono'
        className='fill-blue font-semibold underline'
        delay={delay + 200}
      >
        payouts.md
      </FigureText>
      <StepPhases
        phases={[
          {
            from: REWRITTEN_AT + 1,
            still: <HoldsCheck {...linker.check} />,
            acted: <PopCheck {...linker.check} delay={900} />,
          },
        ]}
      />
    </Sheet>
  );
};

const drawingOf = (layout: Layout) => {
  const { home, code } = layout;
  const day = dayAt(home);
  const refunds = layout.linkers[0];

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Code code={code} />
      <Part steps={[1]}>
        <Flow from={layout.covers.from} to={layout.covers.to} owner='project' delay={600} />
        <FigureText x={layout.covers.label.x} y={layout.covers.label.y} kind='note' delay={700}>
          covers
        </FigureText>
      </Part>
      <Home home={home} />
      <Part steps={[2]}>
        {layout.linkers.map((linker, order) => (
          <LinkerSheet key={linker.name} linker={linker} delay={200 + order * 150} />
        ))}
        {layout.links.map((link, order) => (
          <Flow key={order} {...link} owner='project' delay={600 + order * 200} phase={order * 900} />
        ))}
      </Part>
      <StepPhases
        phases={[
          {
            from: FLAGGED_AT,
            still: (
              <>
                <Flow {...layout.flag} owner='agent' delay={100} />
                <Call x={home.x + home.width - 26} y={home.y + 26} delay={500} />
              </>
            ),
          },
          { from: REWRITTEN_AT, still: null },
        ]}
      />
      <OnArrival actor='agent' stop={0}>
        <Flash x={home.x + 12} y={day.y - 24} width={home.width - 24} height={34} />
      </OnArrival>
      {refunds && (
        <OnArrival actor='agent' stop={1}>
          <ReadSweep {...refunds.box} corner={20} />
          <ReadSweep {...home} corner={20} delay={700} />
        </OnArrival>
      )}
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const OnePlace = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
