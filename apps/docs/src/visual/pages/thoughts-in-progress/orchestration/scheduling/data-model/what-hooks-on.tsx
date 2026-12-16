import { Flow } from '@/figure/drawings/flow';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Owner } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import {
  type Box,
  TALL_WIDTH,
  WIDE_WIDTH,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';

import { Card } from './card';

const LABEL =
  'What hooks onto the schedules. The calendar on the surface asks what is there this month. An agent that plans something asks whether Saturday is free. The part of the surface that needs you asks what is due for you. Your agents ask what they can pick up. They all read the same schedules and keep nothing of their own. What you and your agents do comes back as a fact, so all four are right at once.';

const SUMMARY = 'everything reads the same schedules, and what is done comes back';

const STEPS: FigureStep[] = [
  { text: 'the schedules and what happened' },
  { text: 'a calendar and an agent that plans read them' },
  { text: 'what needs you and what your agents pick up come from them too' },
  { text: 'what is done comes back' },
];

const READERS = [
  { name: 'A calendar', note: 'What is there this month?', step: 2 },
  { name: 'An agent that plans', note: 'Is Saturday free?', step: 2 },
  { name: 'Needs you', note: 'What is due for you?', step: 3 },
  { name: 'Your agents', note: 'What can we pick up?', step: 3 },
];

const BACK_STEP = 4;

type Line = { from: Point; to: Point; via?: Point };
type Back = Line & { owner: Owner; label?: Point };
type Places = { core: Box; readers: Box[]; lines: Line[]; backs: Back[] };

const Done = ({ at }: { at: Point }) => (
  <FigureText {...at} kind='note' anchor='middle' delay={600}>
    done
  </FigureText>
);

const drawingOf = ({ core, readers, lines, backs }: Places, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {lines.map((line, index) => (
      <Flow key={index} {...line} owner='engine' steps={[READERS[index]?.step ?? 1]} phase={index * 400} />
    ))}
    {backs.map(({ from, to, via, owner }, index) => (
      <Flow key={owner} from={from} to={to} via={via} owner={owner} steps={[BACK_STEP]} delay={index * 300} />
    ))}
    <Card box={core} name='Scheduling' note='rules and what happened' steps={[1]} />
    {READERS.map(({ step, ...reader }, index) => {
      const box = readers[index];
      return box && <Card key={reader.name} box={box} {...reader} steps={[step]} delay={500} />;
    })}
    {backs.map(
      ({ label, owner }) =>
        label && (
          <Part key={owner} steps={[BACK_STEP]}>
            <Done at={label} />
          </Part>
        ),
    )}
  </>
);

const EDGE = 16;
const READER_WIDE = 256;
const READER_HIGH = 76;
const WIDE_HEIGHT = 270;
const CORE: Box = { x: 352, y: 97, width: 236, height: 76 };

const widePlaces = (): Places => {
  const right = WIDE_WIDTH - EDGE - READER_WIDE;
  const low = WIDE_HEIGHT - EDGE - READER_HIGH;
  const size = { width: READER_WIDE, height: READER_HIGH };
  const readers: Box[] = [
    { x: EDGE, y: EDGE, ...size },
    { x: EDGE, y: low, ...size },
    { x: right, y: EDGE, ...size },
    { x: right, y: low, ...size },
  ];
  const coreRight = CORE.x + CORE.width;
  const [upper, lower] = [CORE.y + 22, CORE.y + CORE.height - 22];
  const [top, bottom] = [EDGE + READER_HIGH / 2, low + READER_HIGH / 2];
  const under = CORE.y + CORE.height;

  return {
    core: CORE,
    readers,
    lines: [
      { from: { x: CORE.x, y: upper }, to: { x: EDGE + READER_WIDE, y: top } },
      { from: { x: CORE.x, y: lower }, to: { x: EDGE + READER_WIDE, y: bottom } },
      { from: { x: coreRight, y: upper }, to: { x: right, y: top } },
      { from: { x: coreRight, y: lower }, to: { x: right, y: bottom } },
    ],
    backs: [
      {
        from: { x: right, y: EDGE + 20 },
        to: { x: CORE.x + 150, y: CORE.y },
        via: { x: CORE.x + 150, y: EDGE + 20 },
        owner: 'user',
        label: { x: 560, y: 26 },
      },
      {
        from: { x: right, y: low + READER_HIGH - 20 },
        to: { x: CORE.x + 150, y: under },
        via: { x: CORE.x + 150, y: low + READER_HIGH - 20 },
        owner: 'agent',
        label: { x: 560, y: WIDE_HEIGHT - 18 },
      },
    ],
  };
};

const TALL_READER_HIGH = 70;
const TALL_GAP = 10;
const TALL_CORE: Box = { x: 6, y: EDGE, width: TALL_WIDTH - 12, height: 76 };
const TALL_READERS_Y = EDGE + 76 + 30;
const TALL_READER_X = 40;
const TALL_READER_WIDE = 262;

const tallPlaces = (): Places => {
  const under = TALL_CORE.y + TALL_CORE.height;
  const readers = READERS.map((_, index) => ({
    x: TALL_READER_X,
    y: TALL_READERS_Y + index * (TALL_READER_HIGH + TALL_GAP),
    width: TALL_READER_WIDE,
    height: TALL_READER_HIGH,
  }));
  const middleOf = (index: number): number => (readers[index]?.y ?? 0) + TALL_READER_HIGH / 2;
  const right = TALL_READER_X + TALL_READER_WIDE;

  return {
    core: TALL_CORE,
    readers,
    lines: readers.map((_, index) => ({
      from: { x: 22, y: under },
      to: { x: TALL_READER_X, y: middleOf(index) },
      via: { x: 18, y: middleOf(index) },
    })),
    backs: [
      {
        from: { x: right, y: middleOf(2) },
        to: { x: 322, y: under },
        via: { x: 324, y: middleOf(2) },
        owner: 'user',
      },
      {
        from: { x: right, y: middleOf(3) },
        to: { x: 340, y: under },
        via: { x: 346, y: middleOf(3) },
        owner: 'agent',
        label: { x: 330, y: middleOf(3) + 24 },
      },
    ],
  };
};

export const WhatHooksOn = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: WIDE_HEIGHT,
      drawing: drawingOf(widePlaces(), [
        { at: { x: 470, y: 135 }, r: 260, colour: 'mint' },
        { at: { x: 160, y: 60 }, r: 210, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL_READERS_Y + READERS.length * (TALL_READER_HIGH + TALL_GAP) + 6,
      drawing: drawingOf(tallPlaces(), [
        { at: { x: 180, y: 60 }, r: 190, colour: 'mint' },
        { at: { x: 180, y: 290 }, r: 200, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);
