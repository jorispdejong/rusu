import { Mark } from '@/figure/acts/flip';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { CommandChip } from '@/figure/drawings/command-chip';
import { Flash, Ping } from '@/figure/drawings/effects';
import { FileCard, fileWidth } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { BEAD, Commit, Pointer, Rail } from '@/figure/drawings/history';
import { Place } from '@/figure/drawings/place';
import { Pool, type PoolColour } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, FADE, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { monoWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { OnStep } from '@/figure/player/step-gate';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, chipBox, markOf } from '@/visual/pages/how-rusu-works/parts';
import { WorkChip } from '@/visual/pages/how-rusu-works/work-group';

import { StampChip } from './scene';

const LABEL =
  'Bound through coverage. On the left stand the plan files refunds.md and account.md, with a README.md, in the plan folders. On the right stand the code files of the project: refunds.ts, rules.ts and account.ts. The history runs under them. Between plans and code lies coverage.json, and coverage is the links it holds. refunds.md is linked to its own code files, refunds.ts and rules.ts. account.md is linked to its own file, account.ts. Each link carries a stamp, the commit at which plan and file last agreed, and that commit appears on the history with a line from the stamp to it, so the binding is held in git. The links of refunds.md are stamped at a0ac, and the link of account.md at 7b2e. The README is linked to nothing, because only a plan file is bound to code. Agent a7f2 writes the links with the command rusu coverage add, never by hand.';

const SUMMARY = 'coverage links each plan file to its own code files, and each link is stamped with a commit';

const STEPS: FigureStep[] = [
  { text: 'plan files on the left, code files on the right, the history below' },
  { text: 'between them lies coverage.json' },
  { text: 'it links refunds.md to its code files: refunds.ts and rules.ts' },
  { text: 'and account.md to its own file: account.ts' },
  { text: 'each link carries a stamp: the commit where plan and file last agreed' },
  { text: 'a README is linked to nothing: only a plan file is bound to code' },
  { agent: 'a7f2', text: 'writes the links with a command, never by hand' },
];

const GROUND_STEP = 1;
const BAND_STEP = 2;
const REFUNDS_STEP = 3;
const ACCOUNT_STEP = 4;
const STAMP_STEP = 5;
const README_STEP = 6;
const COMMAND_STEP = 7;

const WRITER = 'writer';
const COMMAND_STOP = 0;
const WRITER_STOPS = STEPS.map((_, index) => (index + 1 < COMMAND_STEP ? ABSENT : COMMAND_STOP));

const COMMAND = 'rusu coverage add';
const BAND_NAME = 'coverage.json';
const CARD_HEIGHT = 44;
const PILL_WIDTH = 52;
const PILL_HEIGHT = 22;
const LINK_WIDTH = 4;

type PlanFile = 'refunds' | 'account';
type CodeFile = 'refunds' | 'rules' | 'account';

const PLAN_NAMES: Record<PlanFile, string> = { refunds: 'refunds.md', account: 'account.md' };
const CODE_NAMES: Record<CodeFile, string> = { refunds: 'refunds.ts', rules: 'rules.ts', account: 'account.ts' };

const COMMITS = ['a0ac', '7b2e'];

type Link = { plan: PlanFile; code: CodeFile; commit: number; step: number };

const LINKS: Link[] = [
  { plan: 'refunds', code: 'refunds', commit: 0, step: REFUNDS_STEP },
  { plan: 'refunds', code: 'rules', commit: 0, step: REFUNDS_STEP },
  { plan: 'account', code: 'account', commit: 1, step: ACCOUNT_STEP },
];

type Side = 'across' | 'down';
type PerLink = Record<CodeFile, number>;

type Layout = {
  width: number;
  height: number;
  side: Side;
  plansOutline: Box;
  readme: Point;
  plans: Record<PlanFile, Point>;
  band: Box;
  project: Box;
  code: Record<CodeFile, Point>;
  along: PerLink;
  bend: PerLink;
  rail: { label: Point; y: number; from: number; to: number; xs: number[] };
  command: Point;
  writer: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour; strength?: number }>;
};

const WIDE: Layout = {
  width: 940,
  height: 440,
  side: 'across',
  plansOutline: { x: 20, y: 70, width: 230, height: 250 },
  readme: { x: 40, y: 100 },
  plans: { refunds: { x: 40, y: 150 }, account: { x: 40, y: 250 } },
  band: { x: 300, y: 70, width: 340, height: 250 },
  project: { x: 690, y: 60, width: 230, height: 270 },
  code: { refunds: { x: 712, y: 120 }, rules: { x: 712, y: 180 }, account: { x: 712, y: 260 } },
  along: { refunds: 0.4, rules: 0.6, account: 0.5 },
  bend: { refunds: 30, rules: -30, account: 30 },
  rail: { label: { x: 28, y: 356 }, y: 380, from: 28, to: 912, xs: [470, 560] },
  command: { x: 390, y: 14 },
  writer: { from: { x: 300, y: -40 }, legs: [{ to: { x: 372, y: 34 }, tag: 'left' }], exit: { x: 980, y: 20 } },
  pools: [
    { at: { x: 135, y: 200 }, r: 170, colour: 'mint' },
    { at: { x: 470, y: 200 }, r: 260, colour: 'mint' },
    { at: { x: 805, y: 200 }, r: 170, colour: 'cyan' },
    { at: { x: 470, y: 390 }, r: 220, colour: 'cyan', strength: 0.6 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 710,
  side: 'down',
  plansOutline: { x: 16, y: 64, width: 328, height: 122 },
  readme: { x: 236, y: 80 },
  plans: { refunds: { x: 40, y: 122 }, account: { x: 190, y: 122 } },
  band: { x: 16, y: 206, width: 328, height: 200 },
  project: { x: 6, y: 426, width: 348, height: 176 },
  code: { refunds: { x: 40, y: 470 }, rules: { x: 155, y: 540 }, account: { x: 206, y: 470 } },
  along: { refunds: 0.6, rules: 0.3, account: 0.45 },
  bend: { refunds: -158, rules: -169, account: 108 },
  rail: { label: { x: 130, y: 636 }, y: 660, from: 20, to: 340, xs: [60, 320] },
  command: { x: 16, y: 8 },
  writer: { from: { x: 400, y: 28 }, legs: [{ to: { x: 250, y: 28 }, tag: 'right' }], exit: { x: 400, y: 60 } },
  pools: [
    { at: { x: 180, y: 130 }, r: 170, colour: 'mint' },
    { at: { x: 180, y: 306 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 514 }, r: 170, colour: 'cyan' },
    { at: { x: 180, y: 660 }, r: 170, colour: 'cyan', strength: 0.6 },
  ],
};

const planCard = (layout: Layout, file: PlanFile): Box => ({
  ...layout.plans[file],
  width: fileWidth(PLAN_NAMES[file]),
  height: CARD_HEIGHT,
});

const codeCard = (layout: Layout, file: CodeFile): Box => ({
  ...layout.code[file],
  width: fileWidth(CODE_NAMES[file]),
  height: CARD_HEIGHT,
});

const linkEnds = (layout: Layout, plan: PlanFile, code: CodeFile): { from: Point; to: Point } => {
  const source = planCard(layout, plan);
  const target = codeCard(layout, code);
  if (layout.side === 'across')
    return {
      from: { x: source.x + source.width, y: source.y + source.height / 2 },
      to: { x: target.x - 4, y: target.y + target.height / 2 },
    };
  return {
    from: { x: source.x + source.width / 2, y: source.y + source.height },
    to: { x: target.x + target.width / 2, y: target.y - 4 },
  };
};

const pillOf = (layout: Layout, plan: PlanFile, code: CodeFile): Point => {
  const { from, to } = linkEnds(layout, plan, code);
  const share = layout.along[code];
  return { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share };
};

const midpoint = (from: Point, to: Point): Point => ({ x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 });

const pillBox = (centre: Point): Box => ({
  x: centre.x - PILL_WIDTH / 2,
  y: centre.y - PILL_HEIGHT / 2,
  width: PILL_WIDTH,
  height: PILL_HEIGHT,
});

const beadAt = (layout: Layout, index: number): Point => ({ x: layout.rail.xs[index] ?? 0, y: layout.rail.y });

interface BandProps {
  band: Box;
}

const Band = ({ band }: BandProps) => {
  const labelWidth = monoWidth(BAND_NAME, 15) + 24;
  return (
    <g className={FADE} style={at(100)}>
      <rect
        {...band}
        rx='18'
        strokeWidth='1.8'
        strokeDasharray='6 6'
        className='fill-mint/[0.07] stroke-[color-mix(in_oklab,var(--color-mint)_70%,var(--color-cyan))]'
      />
      <rect x={band.x + 16} y={band.y - 13} width={labelWidth} height='26' rx='13' className='fill-surface' />
      <text x={band.x + 28} y={band.y + 5} className='fill-ink font-code text-[15px] font-semibold'>
        {BAND_NAME}
      </text>
    </g>
  );
};

const drawingOf = (layout: Layout) => {
  const readme = chipBox(layout.readme, 'README.md');

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={`${pool.at.x}-${pool.at.y}`}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <OwnerOutline {...layout.plansOutline} owner='plans' label='plan folders' delay={100} steps={[GROUND_STEP]} />
      <WorkChip {...layout.readme} name='README.md' delay={250} steps={[GROUND_STEP]} />
      {(['refunds', 'account'] as const).map((file, order) => (
        <FileCard
          key={file}
          {...layout.plans[file]}
          name={PLAN_NAMES[file]}
          owner='project'
          delay={300 + order * 100}
          steps={[GROUND_STEP]}
        />
      ))}
      <Place {...layout.project} name='project' delay={150} steps={[GROUND_STEP]} />
      {(['refunds', 'rules', 'account'] as const).map((file, order) => (
        <FileCard
          key={file}
          {...layout.code[file]}
          name={CODE_NAMES[file]}
          owner='project'
          delay={400 + order * 100}
          steps={[GROUND_STEP]}
        />
      ))}
      <Rail
        d={`M ${layout.rail.from} ${layout.rail.y} H ${layout.rail.to}`}
        comets={1}
        periodMs={7000}
        delay={300}
        steps={[GROUND_STEP]}
      />
      <Part steps={[GROUND_STEP]}>
        <FigureText x={layout.rail.label.x} y={layout.rail.label.y} kind='caps' className='fill-ink/50' delay={400}>
          history
        </FigureText>
      </Part>
      <Part steps={[STAMP_STEP]}>
        {COMMITS.map((label, index) => (
          <Commit key={label} {...beadAt(layout, index)} kind='stamp' label={label} delay={600 + index * 200} />
        ))}
      </Part>
      <Part steps={[BAND_STEP]}>
        <Band band={layout.band} />
      </Part>
      {LINKS.map((link, order) => {
        const ends = linkEnds(layout, link.plan, link.code);
        return (
          <Part key={link.code} steps={[link.step]}>
            <Flow
              {...ends}
              via={midpoint(ends.from, ends.to)}
              owner='project'
              width={LINK_WIDTH}
              delay={200 + (order % 2) * 300}
              phase={order * 400}
            />
          </Part>
        );
      })}
      {[REFUNDS_STEP, ACCOUNT_STEP].map(step => (
        <OnStep key={step} at={[step]}>
          {LINKS.filter(link => link.step === step).map((link, order) => {
            const card = codeCard(layout, link.code);
            return (
              <Ping
                key={link.code}
                x={card.x + card.width / 2}
                y={card.y + card.height / 2}
                r={card.width / 2 + 8}
                colour='holds'
                delay={1100 + order * 300}
              />
            );
          })}
        </OnStep>
      ))}
      <Part steps={[STAMP_STEP]}>
        {LINKS.map((link, order) => {
          const pill = pillBox(pillOf(layout, link.plan, link.code));
          const bead = beadAt(layout, link.commit);
          const from = { x: pill.x + pill.width / 2, y: pill.y + pill.height };
          const to = { x: bead.x, y: bead.y - BEAD - 6 };
          const via = { x: (from.x + to.x) / 2 + layout.bend[link.code], y: (from.y + to.y) / 2 };
          return (
            <g key={link.code}>
              <g className={APPEAR} style={at(200 + order * 200)}>
                <StampChip box={pill} stamp={COMMITS[link.commit] ?? ''} />
              </g>
              <Pointer from={from} to={to} via={via} delay={800 + order * 200} />
            </g>
          );
        })}
      </Part>
      <Part steps={[README_STEP]}>
        <g className={APPEAR} style={at(200)}>
          <Mark {...markOf(readme)} kind='open' />
        </g>
      </Part>
      <CommandChip {...layout.command} command={COMMAND} delay={200} steps={[COMMAND_STEP]} />
      <OnArrival actor={WRITER} stop={COMMAND_STOP}>
        <Flash {...layout.band} corner={18} />
      </OnArrival>
      <Actor id={WRITER} route={layout.writer} stepStops={WRITER_STOPS} names={['a7f2', '3c9e', 'e41b']} />
    </>
  );
};

export const Coverage = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
