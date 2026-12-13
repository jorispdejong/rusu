import { Actor } from '@/figure/actor';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Commit, type CommitKind, Rail } from '@/figure/history';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'Three flows a project may choose, and each keeps the stamp last and the history whole. Straight on the base branch: commits and then a stamp, on one line. A task branch: commits and a stamp on a branch, merged into main with a merge commit. A family of branches: two child branches, each stamped and merged into their parent, which is stamped again and merged into main.';

const SUMMARY = 'any flow fits that keeps the stamp last and every merge a merge commit';

const STEPS: FigureStep[] = [
  { text: 'straight on the base branch: commits, then a stamp' },
  { text: 'a task branch: stamped last, then merged with a merge commit' },
  { text: 'a family of branches: each child stamped and merged into its parent, which is stamped again' },
];

type Lane = { d: string; label?: string; at?: Point; anchor?: 'start' | 'middle' | 'end' };

type Walker = { id: string; stops: Point[]; from: Point; exit: Point; names: string[] };

type Band = {
  caption: { at: Point; text: string };
  lanes: Lane[];
  commits: Array<{ at: Point; kind: CommitKind }>;
  walkers: Walker[];
};

type Layout = {
  width: number;
  height: number;
  bands: [Band, Band, Band];
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const above = (points: Point[], rise: number): Point[] => points.map(point => ({ x: point.x, y: point.y - rise }));

const beside = (points: Point[], shift: number): Point[] => points.map(point => ({ x: point.x + shift, y: point.y }));

const WIDE: Layout = {
  width: 940,
  height: 520,
  bands: [
    {
      caption: { at: { x: 30, y: 28 }, text: 'straight on the base branch' },
      lanes: [{ d: 'M 30 84 H 910', label: 'main', at: { x: 900, y: 62 }, anchor: 'end' }],
      commits: [
        { at: { x: 330, y: 84 }, kind: 'work' },
        { at: { x: 430, y: 84 }, kind: 'work' },
        { at: { x: 530, y: 84 }, kind: 'stamp' },
        { at: { x: 650, y: 84 }, kind: 'work' },
        { at: { x: 750, y: 84 }, kind: 'stamp' },
      ],
      walkers: [
        {
          id: 'straight',
          from: { x: 240, y: -40 },
          stops: above(
            [
              { x: 330, y: 84 },
              { x: 430, y: 84 },
              { x: 530, y: 84 },
              { x: 650, y: 84 },
              { x: 750, y: 84 },
            ],
            36,
          ),
          exit: { x: 860, y: -40 },
          names: ['a7f2', '9b05', 'c2d7'],
        },
      ],
    },
    {
      caption: { at: { x: 30, y: 150 }, text: 'a task branch' },
      lanes: [
        { d: 'M 30 256 H 910', label: 'main', at: { x: 900, y: 234 }, anchor: 'end' },
        {
          d: 'M 250 256 C 300 256, 290 200, 340 200 H 620 C 670 200, 660 256, 710 256',
          label: 'task',
          at: { x: 290, y: 194 },
          anchor: 'end',
        },
      ],
      commits: [
        { at: { x: 400, y: 200 }, kind: 'work' },
        { at: { x: 490, y: 200 }, kind: 'work' },
        { at: { x: 580, y: 200 }, kind: 'stamp' },
        { at: { x: 710, y: 256 }, kind: 'merge' },
      ],
      walkers: [
        {
          id: 'task',
          from: { x: 320, y: 110 },
          stops: above(
            [
              { x: 400, y: 200 },
              { x: 490, y: 200 },
              { x: 580, y: 200 },
              { x: 700, y: 236 },
            ],
            42,
          ),
          exit: { x: 990, y: 180 },
          names: ['a7f2', '51fa', '0e8c'],
        },
      ],
    },
    {
      caption: { at: { x: 30, y: 318 }, text: 'a family of branches' },
      lanes: [
        { d: 'M 30 490 H 910', label: 'main', at: { x: 900, y: 468 }, anchor: 'end' },
        {
          d: 'M 90 490 C 130 490, 120 440, 160 440 H 800 C 840 440, 830 490, 870 490',
          label: 'parent',
          at: { x: 150, y: 428 },
          anchor: 'end',
        },
        {
          d: 'M 190 440 C 230 440, 220 340, 260 340 H 650 C 690 340, 680 440, 720 440',
          label: 'child-b',
          at: { x: 270, y: 318 },
          anchor: 'start',
        },
        {
          d: 'M 270 440 C 300 440, 295 390, 325 390 H 520 C 550 390, 545 440, 575 440',
          label: 'child-a',
          at: { x: 312, y: 382 },
          anchor: 'end',
        },
      ],
      commits: [
        { at: { x: 390, y: 390 }, kind: 'work' },
        { at: { x: 480, y: 390 }, kind: 'stamp' },
        { at: { x: 440, y: 340 }, kind: 'work' },
        { at: { x: 600, y: 340 }, kind: 'stamp' },
        { at: { x: 575, y: 440 }, kind: 'merge' },
        { at: { x: 720, y: 440 }, kind: 'merge' },
        { at: { x: 790, y: 440 }, kind: 'stamp' },
        { at: { x: 870, y: 490 }, kind: 'merge' },
      ],
      walkers: [
        {
          id: 'child-b',
          from: { x: 360, y: 250 },
          stops: above(
            [
              { x: 440, y: 340 },
              { x: 600, y: 340 },
            ],
            40,
          ),
          exit: { x: 760, y: 250 },
          names: ['3c9e', 'd36a'],
        },
        {
          id: 'child-a',
          from: { x: 300, y: 560 },
          stops: [
            { x: 390, y: 432 },
            { x: 480, y: 432 },
          ],
          exit: { x: 560, y: 560 },
          names: ['a7f2', 'b871'],
        },
      ],
    },
  ],
  pools: [
    { at: { x: 540, y: 120 }, r: 260, colour: 'mint' },
    { at: { x: 500, y: 400 }, r: 300, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 690,
  bands: [
    {
      caption: { at: { x: 20, y: 22 }, text: 'straight on the base branch' },
      lanes: [{ d: 'M 20 84 H 340', label: 'main', at: { x: 340, y: 116 }, anchor: 'end' }],
      commits: [
        { at: { x: 90, y: 84 }, kind: 'work' },
        { at: { x: 150, y: 84 }, kind: 'stamp' },
        { at: { x: 220, y: 84 }, kind: 'work' },
        { at: { x: 280, y: 84 }, kind: 'stamp' },
      ],
      walkers: [
        {
          id: 'straight',
          from: { x: 40, y: -30 },
          stops: above(
            [
              { x: 90, y: 84 },
              { x: 150, y: 84 },
              { x: 220, y: 84 },
              { x: 280, y: 84 },
            ],
            40,
          ),
          exit: { x: 390, y: 20 },
          names: ['a7f2', '9b05', 'c2d7'],
        },
      ],
    },
    {
      caption: { at: { x: 20, y: 140 }, text: 'a task branch' },
      lanes: [
        { d: 'M 20 256 H 340', label: 'main', at: { x: 20, y: 284 }, anchor: 'start' },
        { d: 'M 40 256 C 70 256, 60 204, 100 204 H 250 C 290 204, 280 256, 310 256' },
      ],
      commits: [
        { at: { x: 130, y: 204 }, kind: 'work' },
        { at: { x: 190, y: 204 }, kind: 'work' },
        { at: { x: 250, y: 204 }, kind: 'stamp' },
        { at: { x: 310, y: 256 }, kind: 'merge' },
      ],
      walkers: [
        {
          id: 'task',
          from: { x: 60, y: 120 },
          stops: [
            ...above(
              [
                { x: 130, y: 204 },
                { x: 190, y: 204 },
                { x: 250, y: 204 },
              ],
              40,
            ),
            { x: 318, y: 214 },
          ],
          exit: { x: 390, y: 180 },
          names: ['a7f2', '51fa', '0e8c'],
        },
      ],
    },
    {
      caption: { at: { x: 20, y: 312 }, text: 'a family of branches' },
      lanes: [
        { d: 'M 40 328 V 684', label: 'main', at: { x: 54, y: 340 }, anchor: 'start' },
        {
          d: 'M 40 342 C 40 366, 110 354, 110 378 V 640 C 110 664, 40 652, 40 676',
        },
        {
          d: 'M 110 384 C 110 408, 270 396, 270 420 V 530 C 270 562, 110 546, 110 580',
        },
        {
          d: 'M 110 406 C 110 424, 190 420, 190 440 V 512 C 190 532, 110 522, 110 542',
        },
      ],
      commits: [
        { at: { x: 190, y: 454 }, kind: 'work' },
        { at: { x: 190, y: 500 }, kind: 'stamp' },
        { at: { x: 270, y: 446 }, kind: 'work' },
        { at: { x: 270, y: 504 }, kind: 'stamp' },
        { at: { x: 110, y: 542 }, kind: 'merge' },
        { at: { x: 110, y: 580 }, kind: 'merge' },
        { at: { x: 110, y: 626 }, kind: 'stamp' },
        { at: { x: 40, y: 676 }, kind: 'merge' },
      ],
      walkers: [
        {
          id: 'child-b',
          from: { x: 330, y: 390 },
          stops: beside(
            [
              { x: 270, y: 446 },
              { x: 270, y: 504 },
            ],
            48,
          ),
          exit: { x: 330, y: 620 },
          names: ['3c9e', 'd36a'],
        },
        {
          id: 'child-a',
          from: { x: 200, y: 390 },
          stops: beside(
            [
              { x: 190, y: 454 },
              { x: 190, y: 500 },
            ],
            -40,
          ),
          exit: { x: 180, y: 600 },
          names: ['a7f2', 'b871'],
        },
      ],
    },
  ],
  pools: [
    { at: { x: 180, y: 150 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: 520 }, r: 220, colour: 'cyan' },
  ],
};

const routeOf = (walker: Walker): Route => ({
  from: walker.from,
  legs: walker.stops.map(stop => ({ to: stop })),
  exit: walker.exit,
});

const stopsOf = (walker: Walker, band: number): number[] =>
  STEPS.map((_, step) => (step === band ? walker.stops.length - 1 : ABSENT));

const drawingOf = (layout: Layout) => (
  <>
    {layout.pools.map(pool => (
      <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} strength={0.7} />
    ))}
    {layout.bands.map((band, order) => (
      <Part key={band.caption.text} steps={[order + 1]}>
        <FigureText
          x={band.caption.at.x}
          y={band.caption.at.y}
          kind='caps'
          className='fill-ink/70'
          delay={100 + order * 200}
        >
          {band.caption.text}
        </FigureText>
        {band.lanes.map((lane, index) => (
          <g key={lane.d}>
            <Rail d={lane.d} comets={1} periodMs={5000 + index * 900} delay={200 + order * 250 + index * 150} />
            {lane.label && lane.at && (
              <FigureText
                x={lane.at.x}
                y={lane.at.y}
                kind='mono'
                anchor={lane.anchor}
                className='fill-ink/55'
                delay={300 + order * 250}
              >
                {lane.label}
              </FigureText>
            )}
          </g>
        ))}
        {band.commits.map((commit, index) => (
          <Commit
            key={`${commit.at.x}-${commit.at.y}`}
            x={commit.at.x}
            y={commit.at.y}
            kind={commit.kind}
            delay={500 + order * 250 + index * 80}
          />
        ))}
      </Part>
    ))}
    {layout.bands.flatMap((band, order) =>
      band.walkers.map(walker => (
        <Actor
          key={walker.id}
          id={walker.id}
          route={routeOf(walker)}
          stepStops={stopsOf(walker, order)}
          restStop={walker.stops.length - 1}
          names={walker.names}
        />
      )),
    )}
  </>
);

export const Flows = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
