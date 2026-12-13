import { useId } from 'react';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { CommandChip } from '@/figure/command-chip';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard } from '@/figure/file-card';
import { Commit, Landing, Rail } from '@/figure/history';
import { FADE, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { TRAVEL_MS, Travel } from '@/figure/travel';

import { FadeIn, PopIn } from './replaced';

const LABEL =
  'One working tree and one index, shared by two agents. Agent a7f2 edits src/upload.ts and plans/upload.md. Agent 3c9e edits src/auth.ts and stages it with git add. A plain git commit would carry every staged path, so it would take src/auth.ts of 3c9e along. So a7f2 commits by naming its own two paths, and the commit holds only those. src/auth.ts stays staged in the index, untouched, for 3c9e to commit.';

const SUMMARY = 'an agent commits only the paths it names; what another agent staged stays where it is';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'edited src/upload.ts and plans/upload.md' },
  { agent: '3c9e', text: 'edited src/auth.ts and staged it: the index is shared' },
  { text: 'a plain git commit would carry every staged path, src/auth.ts of 3c9e too' },
  { agent: 'a7f2', text: 'committed by naming its two paths; the commit holds only those' },
  { agent: '3c9e', text: 'still has src/auth.ts staged, untouched' },
];

const PLAIN = 3;

const NAMED = 4;

const COMMITTER_STOPS = [0, 0, 0, 1, 1];

const KEEPER_STOPS = [ABSENT, 0, 0, 0, 0];

const COMMITTER_NAMES = ['a7f2', 'e41b', '9b05', 'd36a'];

const OWN = ['src/upload.ts', 'plans/upload.md'];

const OTHER = 'src/auth.ts';

const CARD_MIDDLE = 22;

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  tree: Box;
  index: Box;
  indexCaps: Point;
  own: Point[];
  other: Point;
  slots: { other: Point; own: Point[] };
  rail: string;
  railLabel: Point;
  commit: Point;
  chip: Point;
  list: Point[];
  taken: { call: Point; note: Point };
  kept: Point;
  committer: Route;
  keeper: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 460,
  tree: { x: 16, y: 16, width: 584, height: 428 },
  index: { x: 36, y: 272, width: 544, height: 150 },
  indexCaps: { x: 58, y: 302 },
  own: [
    { x: 48, y: 84 },
    { x: 48, y: 140 },
  ],
  other: { x: 400, y: 84 },
  slots: {
    other: { x: 56, y: 326 },
    own: [
      { x: 210, y: 326 },
      { x: 381, y: 326 },
    ],
  },
  rail: 'M 626 96 H 920',
  railLabel: { x: 916, y: 72 },
  commit: { x: 666, y: 96 },
  chip: { x: 690, y: 128 },
  list: [
    { x: 690, y: 196 },
    { x: 690, y: 250 },
    { x: 690, y: 304 },
  ],
  taken: { call: { x: 852, y: 326 }, note: { x: 690, y: 374 } },
  kept: { x: 56, y: 402 },
  committer: {
    from: { x: -40, y: 210 },
    legs: [
      { to: { x: 258, y: 118 }, via: { x: 150, y: 230 } },
      { to: { x: 734, y: 50 }, via: { x: 500, y: 20 } },
    ],
    exit: { x: 790, y: -40 },
    exitVia: { x: 780, y: 10 },
  },
  keeper: {
    from: { x: 566, y: -40 },
    legs: [{ to: { x: 566, y: 118 }, via: { x: 590, y: 40 } }],
  },
  pools: [
    { at: { x: 300, y: 240 }, r: 280, colour: 'cyan' },
    { at: { x: 740, y: 220 }, r: 220, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 730,
  tree: { x: 6, y: 6, width: 348, height: 432 },
  index: { x: 18, y: 222, width: 324, height: 204 },
  indexCaps: { x: 36, y: 250 },
  own: [
    { x: 24, y: 56 },
    { x: 24, y: 108 },
  ],
  other: { x: 24, y: 160 },
  slots: {
    other: { x: 36, y: 266 },
    own: [
      { x: 36, y: 318 },
      { x: 36, y: 370 },
    ],
  },
  rail: 'M 20 478 H 340',
  railLabel: { x: 340, y: 458 },
  commit: { x: 52, y: 478 },
  chip: { x: 80, y: 504 },
  list: [
    { x: 80, y: 566 },
    { x: 80, y: 616 },
    { x: 80, y: 666 },
  ],
  taken: { call: { x: 240, y: 688 }, note: { x: 262, y: 693 } },
  kept: { x: 190, y: 294 },
  committer: {
    from: { x: 400, y: 60 },
    legs: [
      { to: { x: 250, y: 82 }, via: { x: 330, y: 40 } },
      { to: { x: 120, y: 446 }, via: { x: 330, y: 400 } },
    ],
    exit: { x: -40, y: 520 },
    exitVia: { x: 0, y: 440 },
  },
  keeper: {
    from: { x: 400, y: 200 },
    legs: [{ to: { x: 210, y: 182 }, via: { x: 300, y: 210 } }],
  },
  pools: [
    { at: { x: 180, y: 240 }, r: 230, colour: 'cyan' },
    { at: { x: 160, y: 620 }, r: 200, colour: 'mint' },
  ],
};

interface IndexBandProps {
  box: Box;
  caps: Point;
}

const IndexBand = ({ box, caps }: IndexBandProps) => {
  const shadeId = useId();

  return (
    <g className={FADE} style={at(300)}>
      <defs>
        <linearGradient id={shadeId} x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='var(--color-cyan)' stopOpacity='0.1' />
          <stop offset='1' stopColor='var(--color-cyan)' stopOpacity='0.03' />
        </linearGradient>
      </defs>
      <rect {...box} rx='18' fill={`url(#${shadeId})`} strokeDasharray='4 6' className='stroke-ink/20' />
      <FigureText x={caps.x} y={caps.y} kind='caps' className='fill-ink/55'>
        index, shared by both
      </FigureText>
    </g>
  );
};

interface HoldsStemProps {
  commit: Point;
  cards: Point[];
}

const HoldsStem = ({ commit, cards }: HoldsStemProps) => {
  const last = cards.at(-1);
  if (!last) return null;
  const middle = (card: Point) => card.y + CARD_MIDDLE;
  const d = [
    `M ${commit.x} ${commit.y + 20} V ${middle(last)}`,
    ...cards.map(card => `M ${commit.x} ${middle(card)} H ${card.x - 8}`),
  ].join(' ');

  return (
    <path d={d} fill='none' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='stroke-ink/20' />
  );
};

const drawingOf = (layout: Layout) => {
  const commitStop = layout.committer.legs[1]?.to;
  const landed = OWN.map((name, order) => ({ name, at: layout.list[order] }));

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} strength={0.7} />
      ))}
      <Place {...layout.tree} name='working tree' delay={100} />
      <IndexBand box={layout.index} caps={layout.indexCaps} />
      <Rail d={layout.rail} comets={1} periodMs={6000} delay={300} />
      <FigureText
        x={layout.railLabel.x}
        y={layout.railLabel.y}
        kind='mono'
        anchor='end'
        className='fill-ink/60'
        delay={400}
      >
        main
      </FigureText>
      {OWN.map((name, order) => {
        const card = layout.own[order];
        if (!card) return null;
        return <FileCard key={name} x={card.x} y={card.y} name={name} owner='project' delay={400} steps={[1]} />;
      })}
      <FileCard x={layout.other.x} y={layout.other.y} name={OTHER} owner='project' delay={400} steps={[2]} />
      <Part steps={[2]}>
        <Travel from={layout.other} to={layout.slots.other} delay={300}>
          <FileCard x={layout.slots.other.x} y={layout.slots.other.y} name={OTHER} owner='project' />
        </Travel>
      </Part>
      <Part steps={[PLAIN]} until={NAMED}>
        {OWN.map((name, order) => {
          const from = layout.own[order];
          const to = layout.slots.own[order];
          if (!from || !to) return null;
          return (
            <Travel key={name} from={from} to={to} delay={order * 160}>
              <FileCard x={to.x} y={to.y} name={name} owner='project' />
            </Travel>
          );
        })}
        <PopIn delay={TRAVEL_MS + 500}>
          <Commit x={layout.commit.x} y={layout.commit.y} />
        </PopIn>
        <FadeIn delay={TRAVEL_MS + 600}>
          <CommandChip x={layout.chip.x} y={layout.chip.y} command='git commit' />
        </FadeIn>
        <FadeIn delay={TRAVEL_MS + 800}>
          <HoldsStem commit={layout.commit} cards={layout.list} />
        </FadeIn>
        {[...OWN, OTHER].map((name, order) => {
          const slot = layout.list[order];
          if (!slot) return null;
          return (
            <FadeIn key={name} delay={TRAVEL_MS + 900 + order * 220}>
              <FileCard x={slot.x} y={slot.y} name={name} owner='project' />
            </FadeIn>
          );
        })}
        <FadeIn delay={TRAVEL_MS + 1700}>
          <Call x={layout.taken.call.x} y={layout.taken.call.y} />
          <FigureText x={layout.taken.note.x} y={layout.taken.note.y} kind='note'>
            from 3c9e
          </FigureText>
        </FadeIn>
      </Part>
      <Part steps={[NAMED]}>
        <PopIn delay={200}>
          <Commit x={layout.commit.x} y={layout.commit.y} />
        </PopIn>
        <FadeIn delay={300}>
          <CommandChip x={layout.chip.x} y={layout.chip.y} command='git commit -- <paths>' />
        </FadeIn>
        <FadeIn delay={400}>
          <HoldsStem commit={layout.commit} cards={layout.list.slice(0, OWN.length)} />
        </FadeIn>
        <OnArrival
          actor='committer'
          stop={1}
          still={landed.map(
            card =>
              card.at && <FileCard key={card.name} x={card.at.x} y={card.at.y} name={card.name} owner='project' />,
          )}
        >
          {OWN.map((name, order) => {
            const from = layout.own[order];
            const to = layout.list[order];
            if (!from || !to) return null;
            return (
              <Travel key={name} from={from} to={to} delay={300 + order * 160}>
                <FileCard x={to.x} y={to.y} name={name} owner='project' />
              </Travel>
            );
          })}
        </OnArrival>
      </Part>
      <Part steps={[5]}>
        <FigureText x={layout.kept.x} y={layout.kept.y} kind='note' delay={300}>
          staged, untouched
        </FigureText>
      </Part>
      {commitStop && (
        <OnArrival actor='committer' stop={1}>
          <Landing from={commitStop} to={layout.commit} />
        </OnArrival>
      )}
      <Actor id='keeper' route={layout.keeper} stepStops={KEEPER_STOPS} rest='stay' names={['3c9e']} />
      <Actor id='committer' route={layout.committer} stepStops={COMMITTER_STOPS} restStop={1} names={COMMITTER_NAMES} />
    </>
  );
};

export const NamedPaths = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
