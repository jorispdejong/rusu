import type { ReactNode } from 'react';

import { cn } from '@rusu/ui/class-names';

import '@/figure/acts/acts.css';
import { StillArrivals } from '@/figure/agent/arrivals';
import '@/figure/agent/still.css';
import '@/figure/drawings/drawings.css';
import '@/figure/look/look.css';
import { FigurePlayer } from '@/figure/player/figure-player';
import '@/figure/player/player.css';
import { MOST_STEPS } from '@/figure/player/step-sequence';

import { CanvasBounds } from './canvas-bounds';
import { Narration } from './narration';
import { Stage } from './stage';
import { type FigureStep, StepRail } from './step-rail';
import './step-rail.css';

export type Composition = { width: number; height: number; drawing: ReactNode };

const SMALLEST_TEXT_UNITS = 13.5;
const SMALLEST_TEXT_PIXELS = 12;
const TALL_MOST_WIDTH_PIXELS = 440;

const readableHeightOf = ({ width, height }: Composition) =>
  `min(${(height * SMALLEST_TEXT_PIXELS) / SMALLEST_TEXT_UNITS}px, min(100cqw, ${TALL_MOST_WIDTH_PIXELS}px) * ${height / width})`;

interface DrawingProps {
  label: string;
  composition: Composition;
  className: string;
}

const Drawing = ({ label, composition, className }: DrawingProps) => (
  <svg
    role='img'
    aria-label={label}
    viewBox={`0 0 ${composition.width} ${composition.height}`}
    className={cn('h-auto w-full overflow-visible', className)}
  >
    <StillArrivals>
      <CanvasBounds width={composition.width} height={composition.height}>
        {composition.drawing}
      </CanvasBounds>
    </StillArrivals>
  </svg>
);

interface FigureProps {
  label: string;
  summary: string;
  steps?: FigureStep[];
  wide: Composition;
  tall: Composition;
  isNarrated?: boolean;
}

export const Figure = ({ label, summary, steps = [], wide, tall, isNarrated = true }: FigureProps) => {
  if (steps.length > MOST_STEPS) throw new Error(`A figure has at most ${MOST_STEPS} steps: ${label}`);

  return (
    <FigurePlayer stepCount={steps.length}>
      <Stage drawingFloor={readableHeightOf(tall)}>
        <Drawing label={label} composition={wide} className='hidden xl:block' />
        <Drawing
          label={label}
          composition={tall}
          className='mx-auto block min-h-(--drawing-floor) max-w-[440px] shrink xl:hidden'
        />
        <Narration steps={steps} summary={summary} isShown={isNarrated} />
        {steps.length > 0 && <StepRail steps={steps} />}
      </Stage>
    </FigurePlayer>
  );
};
