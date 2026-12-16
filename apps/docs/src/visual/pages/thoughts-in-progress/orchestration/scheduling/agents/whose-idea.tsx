import { Choice } from '@/figure/drawings/choice';
import { PopCheck } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Card } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/data-model/card';
import {
  type Box,
  TALL_WIDTH,
  WIDE_WIDTH,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';

import { Bubble, type Speaker, bubbleSize } from './talk';

const LABEL =
  'Whose idea was it. What you say is done right away and read back. An idea of an agent about your time becomes a question to you. An agent plans its own work by itself, and always with an end. When an agent sees that something of yours is done, it asks you, because only you tick it off.';

const SUMMARY = 'your word is done at once, and an idea of an agent about you is a question';

type Case = { name: string; by: Speaker; says: string; outcome: string; isAsked: boolean };

const CASES: Case[] = [
  {
    name: 'You said it',
    by: 'user',
    says: 'Move the dentist to Friday.',
    outcome: 'Done, and read back',
    isAsked: false,
  },
  {
    name: 'An idea about your time',
    by: 'agent',
    says: 'You could run on Tuesdays.',
    outcome: 'You decide',
    isAsked: true,
  },
  {
    name: 'Its own work',
    by: 'agent',
    says: 'I look again on Friday.',
    outcome: 'Done, with an end',
    isAsked: false,
  },
  {
    name: 'Something of yours is done',
    by: 'agent',
    says: 'I see the rent is paid.',
    outcome: 'You tick it off',
    isAsked: true,
  },
];

const STEPS: FigureStep[] = [
  { text: 'what you say is done at once' },
  { text: 'an idea about your time is a question' },
  { text: 'its own work it plans itself, with an end' },
  { text: 'only you tick off what is yours' },
];

type Places = { box: Box; bubble: Point; from: Point; to: Point; mark: Point; choice: Point; outcome: Point };

interface CaseRowProps {
  entry: Case;
  places: Places;
  step: number;
}

const CaseRow = ({ entry, places, step }: CaseRowProps) => {
  const { box, bubble, from, to, mark, choice, outcome } = places;
  const lines = [entry.says];

  return (
    <>
      <Card box={box} name={entry.name} steps={[step]}>
        <Bubble box={{ ...bubble, ...bubbleSize(lines) }} by={entry.by} lines={lines} delay={300} />
      </Card>
      <Flow
        from={from}
        to={to}
        via={{ x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 }}
        owner={entry.by}
        delay={700}
        steps={[step]}
      />
      <Part steps={[step]}>
        {entry.isAsked ? <Choice {...choice} delay={1300} /> : <PopCheck {...mark} delay={1300} />}
        <FigureText {...outcome} delay={1400}>
          {entry.outcome}
        </FigureText>
      </Part>
    </>
  );
};

const drawingOf = (placesAt: (index: number) => Places, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {CASES.map((entry, index) => (
      <CaseRow key={entry.name} entry={entry} places={placesAt(index)} step={index + 1} />
    ))}
  </>
);

const EDGE = 16;
const GAP = 10;
const WIDE_HIGH = 70;
const TALL_HIGH = 146;
const BUBBLE_HIGH = bubbleSize(['']).height;

const widePlaces = (index: number): Places => {
  const y = EDGE + index * (WIDE_HIGH + GAP);
  const middle = y + WIDE_HIGH / 2;
  return {
    box: { x: EDGE, y, width: WIDE_WIDTH - EDGE * 2, height: WIDE_HIGH },
    bubble: { x: 284, y: middle - BUBBLE_HIGH / 2 },
    from: { x: 540, y: middle },
    to: { x: 606, y: middle },
    mark: { x: 676, y: middle },
    choice: { x: 630, y: middle - 16 },
    outcome: { x: 742, y: middle + 5 },
  };
};

const tallPlaces = (index: number): Places => {
  const y = EDGE + index * (TALL_HIGH + GAP);
  return {
    box: { x: 6, y, width: TALL_WIDTH - 12, height: TALL_HIGH },
    bubble: { x: 24, y: y + 46 },
    from: { x: 70, y: y + 46 + BUBBLE_HIGH + 2 },
    to: { x: 70, y: y + 100 },
    mark: { x: 70, y: y + 120 },
    choice: { x: 24, y: y + 104 },
    outcome: { x: 132, y: y + 125 },
  };
};

export const WhoseIdea = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: EDGE * 2 + CASES.length * (WIDE_HIGH + GAP) - GAP,
      drawing: drawingOf(widePlaces, [
        { at: { x: 680, y: 170 }, r: 260, colour: 'mint' },
        { at: { x: 240, y: 90 }, r: 220, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: EDGE * 2 + CASES.length * (TALL_HIGH + GAP) - GAP,
      drawing: drawingOf(tallPlaces, [
        { at: { x: 180, y: 180 }, r: 210, colour: 'mint' },
        { at: { x: 180, y: 480 }, r: 210, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);
