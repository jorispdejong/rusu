import { AgentBody } from '@/figure/agent/agent-body';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FADE, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { type Box, TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';

import { Card } from './card';
import { type Field, Fields, fieldsHigh } from './fields';

const LABEL =
  "Four kinds of entry. A reminder is a moment. Check the orders is a reminder for an agent, every day at 8:00, and an agent does it if it can. Book the dentist is a reminder that only you can do, so it goes straight to Actions. An event has an end too. Sam's birthday is an event to know about, and it blocks nothing. The dentist is an event for you, on Thursday from 14:00 to 15:00, and it blocks that time. All four have the same fields.";

const SUMMARY = 'with an end or without, and for you or not';

const STEPS: FigureStep[] = [
  { text: 'an agent does a reminder, if it can' },
  { text: 'a reminder for you goes straight to Actions' },
  { text: 'an event blocks nothing' },
  { text: 'unless it is for you, and then it blocks your time' },
];

const NONE = 'none';

type Kind = { name: string; note: string; whose: 'user' | 'agent' | 'everyone'; fields: Field[] };

const entry = (what: string, who: string, starts: string, ends: string, repeats: string, about: string): Field[] =>
  Object.entries({ what, for: who, starts, ends, repeats, about }).map(([name, value]) => ({
    name,
    value,
    isEmpty: value === NONE,
  }));

const KINDS: Kind[] = [
  {
    name: 'A reminder',
    note: 'an agent does it, if it can',
    whose: 'agent',
    fields: entry('check the orders', 'agent', 'Tue 2 March, 8:00', NONE, 'every day', 'shop/'),
  },
  {
    name: 'A reminder for you',
    note: 'goes straight to Actions',
    whose: 'user',
    fields: entry('book the dentist', 'you', 'Tue 9 March, 10:00', NONE, NONE, 'dentist.md'),
  },
  {
    name: 'An event to know about',
    note: 'blocks nothing',
    whose: 'everyone',
    fields: entry("Sam's birthday", 'agent', 'Tue 20 April', 'the end of that day', 'every year', NONE),
  },
  {
    name: 'An event for you',
    note: 'blocks your time',
    whose: 'user',
    fields: entry('dentist', 'you', 'Thu 11 March, 14:00', 'Thu 11 March, 15:00', NONE, 'dentist.md'),
  },
];

const DROP = 86;
const VALUE_INSET = 78;
const HIGH = fieldsHigh(DROP, 6);
const EDGE = 16;
const GAP = 12;
const ICON_INSET = 34;

const Whose = ({ whose, spot, step }: { whose: Kind['whose']; spot: Point; step: number }) => {
  if (whose === 'user') return <User {...spot} steps={[step]} delay={200} />;
  if (whose === 'everyone') return null;
  return (
    <Part steps={[step]}>
      <g className={FADE} style={at(200)}>
        <g transform={`translate(${spot.x} ${spot.y})`}>
          <AgentBody size='agent' />
        </g>
      </g>
    </Part>
  );
};

const drawingOf = (boxAt: (index: number) => Box, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {KINDS.map(({ name, note, whose, fields }, index) => {
      const box = boxAt(index);
      const step = index + 1;
      return (
        <g key={name}>
          <Card box={box} name={name} note={note} steps={[step]}>
            <Fields box={box} fields={fields} drop={DROP} inset={VALUE_INSET} />
          </Card>
          <Whose whose={whose} spot={{ x: box.x + box.width - ICON_INSET, y: box.y + ICON_INSET }} step={step} />
        </g>
      );
    })}
  </>
);

const WIDE_CARD = (WIDE_WIDTH - EDGE * 2 - GAP) / 2;

const wideBox = (index: number): Box => ({
  x: EDGE + (index % 2) * (WIDE_CARD + GAP),
  y: EDGE + Math.floor(index / 2) * (HIGH + GAP),
  width: WIDE_CARD,
  height: HIGH,
});

const tallBox = (index: number): Box => ({
  x: 6,
  y: EDGE + index * (HIGH + GAP),
  width: TALL_WIDTH - 12,
  height: HIGH,
});

export const FourKinds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: EDGE * 2 + HIGH * 2 + GAP,
      drawing: drawingOf(wideBox, [
        { at: { x: 680, y: 190 }, r: 270, colour: 'mint' },
        { at: { x: 220, y: 300 }, r: 240, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: EDGE * 2 + HIGH * 4 + GAP * 3,
      drawing: drawingOf(tallBox, [
        { at: { x: 180, y: 220 }, r: 220, colour: 'mint' },
        { at: { x: 180, y: 720 }, r: 220, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);
