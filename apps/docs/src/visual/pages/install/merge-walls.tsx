import { cn } from '@rusu/ui/class-names';

import { DRAW, FADE, at, drawable } from '@/figure/motion';
import { Part } from '@/figure/part';

const CORNER = 30;

type Box = { x: number; y: number; width: number; height: number };

export type Gate = { side: 'right' | 'bottom'; from: number; to: number };

export type WallLabel = { x: number; y: number; text: string; turn?: number };

const wallsPath = ({ x, y, width, height }: Box, gate: Gate): string => {
  const right = x + width;
  const bottom = y + height;
  const corners = {
    bottomRight: `A ${CORNER} ${CORNER} 0 0 1 ${right - CORNER} ${bottom}`,
    bottomLeft: `A ${CORNER} ${CORNER} 0 0 1 ${x} ${bottom - CORNER}`,
    topLeft: `A ${CORNER} ${CORNER} 0 0 1 ${x + CORNER} ${y}`,
    topRight: `A ${CORNER} ${CORNER} 0 0 1 ${right} ${y + CORNER}`,
  };
  if (gate.side === 'right') {
    return [
      `M ${right} ${gate.to}`,
      `V ${bottom - CORNER}`,
      corners.bottomRight,
      `H ${x + CORNER}`,
      corners.bottomLeft,
      `V ${y + CORNER}`,
      corners.topLeft,
      `H ${right - CORNER}`,
      corners.topRight,
      `V ${gate.from}`,
    ].join(' ');
  }
  return [
    `M ${gate.from} ${bottom}`,
    `H ${x + CORNER}`,
    corners.bottomLeft,
    `V ${y + CORNER}`,
    corners.topLeft,
    `H ${right - CORNER}`,
    corners.topRight,
    `V ${bottom - CORNER}`,
    corners.bottomRight,
    `H ${gate.to}`,
  ].join(' ');
};

interface MergeWallsProps {
  box: Box;
  gate: Gate;
  labels: WallLabel[];
  delay?: number;
  steps?: number[];
}

export const MergeWalls = ({ box, gate, labels, delay = 0, steps }: MergeWallsProps) => {
  const d = wallsPath(box, gate);

  return (
    <Part steps={steps}>
      <path
        d={d}
        fill='none'
        strokeWidth='22'
        strokeLinecap='round'
        className={cn('stroke-mint/30 dark:stroke-mint/15', FADE)}
        style={at(delay)}
      />
      <path
        d={d}
        {...drawable}
        fill='none'
        strokeWidth='6'
        strokeLinecap='round'
        className={cn('stroke-[color-mix(in_oklab,var(--color-mint)_78%,var(--color-cyan))] duration-[1800ms]', DRAW)}
        style={at(delay)}
      />
      {labels.map(label => (
        <g key={label.text} transform={`translate(${label.x} ${label.y}) rotate(${label.turn ?? 0})`}>
          <text
            textAnchor='middle'
            className={cn('fill-ink/70 font-text text-[14px] font-semibold', FADE)}
            style={at(delay + 600)}
          >
            {label.text}
          </text>
        </g>
      ))}
    </Part>
  );
};
