'use client';

import { type CSSProperties, useContext, useSyncExternalStore } from 'react';

import { cn } from '@rusu/ui/class-names';

import { REWRITE_MS } from '@/figure/acts/rewrite';
import { TypedLine, type TypedLook } from '@/figure/acts/typed-line';
import { Sheet } from '@/figure/drawings/sheet';
import { FADE, at } from '@/figure/look/motion';
import { monoWidth } from '@/figure/look/text-width';
import { PlayContext, isBeforeStory } from '@/figure/player/player-context';
import type { CurrentStep } from '@/figure/player/step-sequence';
import { Added } from '@/visual/pages/how-rusu-works/added';

import {
  LINE_SIZE,
  type LineMoment,
  type PlanLine,
  firstLineSpot,
  lineWidth,
  linesHeight,
  momentOf,
  planSheetHeight,
} from './plan-line-layout';

const ACT_DELAY = 600;
const STRIKE_MS = 420;
const LEAVE_AFTER = 760;
const LEAVE_MS = 420;
const CLOSE_AFTER = ACT_DELAY + LEAVE_AFTER + LEAVE_MS;
const CLOSING = `600ms var(--ease-settle) ${CLOSE_AFTER}ms`;
const CLOSING_CARD =
  '[&_rect]:transition-[height] [&_rect]:delay-(--closing-delay) [&_rect]:duration-[600ms] [&_rect]:ease-settle';
const MARKER = '[x]';
const STRIKE_RISE = 0.32;

const LOOKS: Record<NonNullable<PlanLine['look']>, string> = {
  text: 'fill-ink font-text font-medium',
  mono: 'fill-ink font-code font-medium',
  heading: 'fill-ink/55 font-display font-semibold tracking-[-0.01em]',
};

const TEXT_STYLE: CSSProperties = { fontSize: LINE_SIZE, whiteSpace: 'pre' };

const watchNothing = () => () => {};

const useShownStep = (): { step: CurrentStep; story: number } => {
  const play = useContext(PlayContext);
  const isHydrated = useSyncExternalStore(
    watchNothing,
    () => true,
    () => false,
  );
  return { step: isHydrated && isBeforeStory(play) ? 0 : play.step, story: play.story };
};

interface StruckOutProps {
  x: number;
  y: number;
  text: string;
  look: TypedLook;
}

const StruckOut = ({ x, y, text, look }: StruckOutProps) => (
  <g
    data-act=''
    style={{ animation: `figure-leave ${LEAVE_MS}ms var(--ease-settle) ${ACT_DELAY + LEAVE_AFTER}ms both` }}
  >
    <text x={x} y={y} className={cn(LOOKS[look], 'fill-ink/70')} style={TEXT_STYLE}>
      {text}
    </text>
    <line
      x1={x - 2}
      x2={x + lineWidth(text, look) + 2}
      y1={y - LINE_SIZE * STRIKE_RISE}
      y2={y - LINE_SIZE * STRIKE_RISE}
      pathLength={1}
      strokeDasharray={1}
      strokeWidth='1.6'
      data-act=''
      className='stroke-coral'
      style={{ animation: `figure-draw ${STRIKE_MS}ms var(--ease-settle) ${ACT_DELAY}ms both` }}
    />
  </g>
);

interface MarkedLineProps {
  x: number;
  y: number;
  text: string;
  markerAt: number;
}

const MarkedLine = ({ x, y, text, markerAt }: MarkedLineProps) => {
  const markerWidth = monoWidth(MARKER, LINE_SIZE);

  return (
    <>
      <Added step={markerAt} box={{ x: x - 4, y: y - 16, width: markerWidth + 8, height: 22 }} corner={6}>
        <text x={x} y={y} className={LOOKS.mono} style={TEXT_STYLE}>
          {MARKER}
        </text>
      </Added>
      <text x={x + monoWidth(`${MARKER} `, LINE_SIZE)} y={y} className={LOOKS.mono} style={TEXT_STYLE}>
        {text.slice(MARKER.length + 1)}
      </text>
    </>
  );
};

interface LineViewProps {
  line: PlanLine;
  x: number;
  y: number;
  moment: LineMoment;
}

const LineView = ({ line, x, y, moment }: LineViewProps) => {
  const look = line.look ?? 'text';
  const still = (text: string) => (
    <text x={x} y={y} className={LOOKS[look]} style={TEXT_STYLE}>
      {text}
    </text>
  );

  if (line.markerAt !== undefined) return <MarkedLine x={x} y={y} text={line.text} markerAt={line.markerAt} />;
  if (look === 'heading' || !line.change || moment === 'before') return still(line.text);
  const { to } = line.change;
  if (moment === 'after') return to === undefined ? null : still(to);
  return (
    <>
      <StruckOut x={x} y={y} text={line.text} look={look} />
      {to !== undefined && (
        <TypedLine x={x} y={y} text={to} size={LINE_SIZE} look={look} delay={ACT_DELAY + REWRITE_MS} />
      )}
    </>
  );
};

interface PlanSheetProps {
  x: number;
  y: number;
  width: number;
  name: string;
  lines: PlanLine[];
  delay?: number;
  steps?: number[];
}

export const PlanSheet = ({ x, y, width, name, lines, delay = 0, steps }: PlanSheetProps) => {
  const { step, story } = useShownStep();
  const first = firstLineSpot({ x, y });

  return (
    <g className={CLOSING_CARD} style={{ '--closing-delay': `${CLOSE_AFTER}ms` } as CSSProperties}>
      <Sheet
        x={x}
        y={y}
        width={width}
        height={planSheetHeight(lines, step)}
        name={name}
        owner='project'
        delay={delay}
        steps={steps}
      >
        <g className={FADE} style={at(delay + 200)}>
          {lines.map((line, index) => {
            const moment = momentOf(line, step);
            return (
              <g
                key={line.text}
                style={{
                  translate: `0 ${linesHeight(lines.slice(0, index), step)}px`,
                  transition: `translate ${CLOSING}`,
                }}
              >
                <g key={moment === 'acting' ? `${story}-${step}` : moment}>
                  <LineView line={line} {...first} moment={moment} />
                </g>
              </g>
            );
          })}
        </g>
      </Sheet>
    </g>
  );
};
