import { Flip } from '@/figure/acts/flip';
import { OnArrival } from '@/figure/agent/arrivals';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { StepGate } from '@/figure/player/step-gate';

import { LINE_INSET, SECTION_INSET } from './scene';

const PLANS_DROP = 80;
const ENTRY_DROP = 106;
const MARKER_SIZE = 14;
const MARKER_WIDTH = 26;

export const entryBox = (sheet: Box): Box => ({
  x: sheet.x + LINE_INSET - 6,
  y: sheet.y + ENTRY_DROP - 19,
  width: 130,
  height: 28,
});

interface MarkerProps {
  x: number;
  y: number;
  text: string;
}

const Marker = ({ x, y, text }: MarkerProps) => (
  <g>
    <rect x={x - 2} y={y - 15} width={MARKER_WIDTH + 2} height='20' rx='4' className='fill-surface' />
    <text x={x} y={y} className='fill-ink font-code font-medium' style={{ fontSize: MARKER_SIZE }}>
      {text}
    </text>
  </g>
);

interface PlansEntryProps {
  sheet: Box;
  actor: string;
  stop: number;
  step: number;
}

export const PlansEntry = ({ sheet, actor, stop, step }: PlansEntryProps) => {
  const at = { x: sheet.x + LINE_INSET, y: sheet.y + ENTRY_DROP };
  const started = <Marker {...at} text='[~]' />;
  const done = <Marker {...at} text='[x]' />;

  return (
    <>
      <FigureText x={sheet.x + SECTION_INSET} y={sheet.y + PLANS_DROP}>
        Plans
      </FigureText>
      <FigureText x={at.x + MARKER_WIDTH + 8} y={at.y} kind='mono'>
        refunds.md
      </FigureText>
      <StepGate until={step}>{started}</StepGate>
      <StepGate from={step}>
        <OnArrival actor={actor} stop={stop} still={done}>
          <Flip from={started} to={done} delay={300} />
        </OnArrival>
      </StepGate>
    </>
  );
};
