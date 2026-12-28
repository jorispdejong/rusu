import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { Pool } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { SHEET_CORNER, sheetBox } from '@/figure/drawings/sheet-layout';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';

import type { Need } from './need';
import { lineBox } from './need-sheet';

const LOOSE: SheetLine[] = [
  { text: 'tried one form for both, dropped it', kind: 'note' },
  { text: 'magic link? maybe later', kind: 'note' },
  { text: 'did the login form today', kind: 'note' },
  { text: 'account next, I think', kind: 'note' },
];

const FRAMED: SheetLine[] = [
  { text: 'What & why', kind: 'name' },
  { text: 'users sign in to their account', kind: 'note' },
  { text: 'Approach', kind: 'name' },
  { text: 'sign-in first, then account', kind: 'note' },
  { text: 'Where it stands', kind: 'name' },
  { text: 'sign-in done, account next', kind: 'note' },
];

const COLD = {
  height: 236,
  plan: { x: 108, y: 14 },
  sheetWidth: 280,
  reader: { x: 64, y: 70 },
  goingOn: { x: 64, y: 196 },
};

const ColdDrawing = () => {
  const loose = sheetBox({ ...COLD.plan, width: COLD.sheetWidth }, LOOSE);
  const framed = sheetBox({ ...COLD.plan, width: COLD.sheetWidth }, FRAMED);
  return (
    <>
      <Pool cx={220} cy={120} r={200} colour='mint' />
      <Part steps={[1]} until={2}>
        <Sheet {...loose} owner='project' name='sign-in' note='plan' lines={LOOSE} />
        <OnArrival actor='reader' stop={0}>
          <FigureText x={COLD.reader.x + 18} y={COLD.reader.y - 18} kind='title' className='fill-coral' delay={900}>
            ?
          </FigureText>
        </OnArrival>
      </Part>
      <Part steps={[2]}>
        <Added step={2} box={framed} corner={SHEET_CORNER}>
          <Sheet {...framed} owner='project' name='sign-in' note='plan' lines={FRAMED} />
        </Added>
      </Part>
      <OnArrival actor='reader' stop={0}>
        <ReadSweep {...loose} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor='reader' stop={1}>
        <Flash {...lineBox(framed, FRAMED, 5)} corner={8} />
      </OnArrival>
      <Actor
        id='reader'
        route={{
          from: { x: -30, y: COLD.reader.y },
          legs: [
            { to: COLD.reader, tag: 'below' },
            { to: COLD.goingOn, tag: 'below' },
          ],
          exit: { x: -30, y: COLD.goingOn.y },
        }}
        stepStops={[0, 0, 1]}
        rest='stay'
        restStop={1}
        names={['3c9e']}
      />
    </>
  );
};

export const A_COLD_AGENT_CONTINUES: Need = {
  name: 'A cold agent continues',
  label:
    'A cold agent continues. Agent 3c9e arrives knowing nothing and finds the plan sign-in as loose notes: tried one form for both, dropped it; magic link, maybe later; did the login form today; account next, I think. It cannot tell what holds. The notes take a frame, written as what is true now: What & why, users sign in to their account; Approach, sign-in first, then account; Where it stands, sign-in done, account next. 3c9e reads it and goes on where the work stands.',
  summary: 'a stranger needs the plan to say what and why, the approach and where the work stands',
  steps: [
    { agent: '3c9e', text: 'arrives knowing nothing, and finds loose notes it cannot follow' },
    { text: 'the notes take a frame, written as what is true now' },
    { agent: '3c9e', text: 'reads where the work stands, and goes on from there' },
  ],
  height: COLD.height,
  Drawing: ColdDrawing,
};
