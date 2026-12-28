import { Mark } from '@/figure/acts/flip';
import { OnArrival } from '@/figure/agent/arrivals';
import { PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { FileCard } from '@/figure/drawings/file-card';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { sheetHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepDim } from '@/figure/player/step-dim';
import { StoryStop } from '@/figure/together/figure-story';
import { cardBox, markOf } from '@/visual/pages/for-humans/parts';

import {
  AGENT,
  CARD_CORNER,
  type Canvas,
  NextAgents,
  REQUEST,
  SHEET_CORNER,
  STORY,
  SessionAgent,
  Stage,
  besideLeg,
} from './scene';

const NAME = 'Drift first';

const LABEL =
  'Drift first. Two things wait for agent a7f2. First comes DRIFT.md, which names sign-in.md because its code changed. Then comes the request, a history of refunds, faded until its turn. The agent reads DRIFT.md. It reads the code of sign-in, which signs in by email or phone, while the plan still says by email. It brings the plan back to true, by email or phone. DRIFT.md is gone, no drift stands in its place, and only then does the agent turn to the request.';

const SUMMARY = 'a session starts with drift: it is reconciled before the request';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'reads DRIFT.md first: the code of sign-in changed' },
  { agent: 'a7f2', text: 'reads that code against its plan' },
  { agent: 'a7f2', text: 'brings the plan back to true' },
  { agent: 'a7f2', text: 'no drift is left, so now the request' },
];

const TRUE_STEP = 3;
const REQUEST_STEP = 4;

const DRIFT_STOP = 0;
const CODE_STOP = 1;
const PLAN_STOP = 2;
const REQUEST_STOP = 3;

const LABEL_RISE = 16;

const DRIFT_LINES: SheetLine[] = [
  { text: 'sign-in.md', kind: 'mono' },
  { text: 'its code changed', kind: 'note' },
];

const CODE_LINES: SheetLine[] = [{ text: 'by email or phone', kind: 'note' }];

const PLAN_LINES: SheetLine[] = [
  { text: 'by email or phone', kind: 'note', change: { step: TRUE_STEP, before: { text: 'by email' } } },
];

type Layout = { canvas: Canvas; cardWidth: number; drift: Point; code: Point; plan: Point; request: Point };

const WIDE: Layout = {
  canvas: { width: 820, height: 360 },
  cardWidth: 216,
  drift: { x: 32, y: 124 },
  code: { x: 298, y: 72 },
  plan: { x: 298, y: 196 },
  request: { x: 564, y: 161 },
};

const TALL: Layout = {
  canvas: { width: 360, height: 550 },
  cardWidth: 264,
  drift: { x: 24, y: 56 },
  code: { x: 24, y: 206 },
  plan: { x: 24, y: 322 },
  request: { x: 24, y: 472 },
};

const sheetBox = (at: Point, width: number, lines: SheetLine[]): Box => ({
  ...at,
  width,
  height: sheetHeight({ ...at, width }, lines),
});

interface NoDriftProps {
  box: Box;
}

const NoDrift = ({ box }: NoDriftProps) => {
  const y = box.y + box.height / 2;
  return (
    <g>
      <rect {...box} rx={SHEET_CORNER} fill='none' strokeWidth='1.5' strokeDasharray='5 5' className='stroke-ink/25' />
      <PopCheck x={box.x + box.width / 2 - 42} y={y} />
      <FigureText x={box.x + box.width / 2 - 18} y={y + 5} kind='name'>
        no drift
      </FigureText>
    </g>
  );
};

const drawingOf = ({ canvas, cardWidth, ...at }: Layout) => {
  const drift = sheetBox(at.drift, cardWidth, DRIFT_LINES);
  const code = sheetBox(at.code, cardWidth, CODE_LINES);
  const plan = sheetBox(at.plan, cardWidth, PLAN_LINES);
  const request = cardBox(at.request, REQUEST);

  return (
    <>
      <Stage {...canvas} />
      <FigureText x={drift.x + 4} y={drift.y - LABEL_RISE} kind='caps'>
        first
      </FigureText>
      <Part steps={[1]} until={REQUEST_STEP}>
        <Sheet {...drift} owner='engine' name='DRIFT.md' lines={DRIFT_LINES} />
      </Part>
      <Part steps={[REQUEST_STEP]}>
        <NoDrift box={drift} />
      </Part>
      <Sheet {...code} owner='project' name='sign-in' note='code' lines={CODE_LINES} delay={200} />
      <Sheet {...plan} owner='project' name='sign-in.md' note='plan' lines={PLAN_LINES} delay={300} />
      <Part steps={[1]} until={TRUE_STEP}>
        <Mark {...markOf(plan)} kind='stale' />
      </Part>
      <StepDim until={REQUEST_STEP}>
        <FigureText x={request.x + 4} y={request.y - LABEL_RISE} kind='caps'>
          then
        </FigureText>
        <FileCard {...at.request} name={REQUEST} owner='outside' delay={400} />
      </StepDim>
      <OnArrival actor={AGENT} stop={DRIFT_STOP}>
        <ReadSweep {...drift} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={CODE_STOP}>
        <ReadSweep {...code} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={PLAN_STOP} still={<Mark {...markOf(plan)} kind='holds' />}>
        <PopCheck {...markOf(plan)} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={REQUEST_STOP}>
        <ReadSweep {...request} corner={CARD_CORNER} />
      </OnArrival>
      <SessionAgent canvas={canvas} legs={[drift, code, plan, request].map(besideLeg)} />
      <NextAgents
        canvas={canvas}
        stepCount={STEPS.length}
        stops={[
          { leg: besideLeg(drift), act: <ReadSweep {...drift} corner={SHEET_CORNER} /> },
          { leg: besideLeg(request), act: <ReadSweep {...request} corner={CARD_CORNER} /> },
        ]}
      />
    </>
  );
};

export const DriftFirst = () => (
  <StoryStop story={STORY} index={0} name={NAME} steps={STEPS}>
    <Figure
      label={LABEL}
      summary={SUMMARY}
      steps={STEPS}
      wide={{ ...WIDE.canvas, drawing: drawingOf(WIDE) }}
      tall={{ ...TALL.canvas, drawing: drawingOf(TALL) }}
      isNarrated={false}
    />
  </StoryStop>
);
