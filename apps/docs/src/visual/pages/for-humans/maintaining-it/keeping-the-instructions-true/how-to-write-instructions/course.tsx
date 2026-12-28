import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { HoldsCheck } from '@/figure/drawings/holds-check';
import { SoftShadow } from '@/figure/look/depth';
import { APPEAR, FADE, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';

import { PARTS } from './the-rule-parts';
import { type Layout, courseTop } from './the-rule-scene';

interface CourseProps {
  layout: Layout;
  index: number;
}

export const Course = ({ layout, index }: CourseProps) => {
  const shadowId = useId();
  const faceId = useId();
  const part = PARTS[index];
  if (!part) return null;
  const { x, width, course } = layout.wall;
  const y = courseTop(layout, index);
  const middle = y + course / 2;

  return (
    <>
      <StepGate from={0} until={index + 1}>
        <rect
          x={x}
          y={y}
          width={width}
          height={course}
          rx='12'
          strokeWidth='1.5'
          strokeDasharray='5 6'
          className={cn('fill-ink/[0.025] stroke-ink/30', FADE)}
          style={at(100 + index * 70)}
        />
      </StepGate>
      <Part steps={[index + 1]}>
        <g className={APPEAR} style={at(150)}>
          <defs>
            <SoftShadow id={shadowId} lift={10} blur={12} />
            <linearGradient id={faceId} x1='0' y1='0' x2='1' y2='1'>
              <stop offset='0' stopColor='var(--color-cyan)' stopOpacity='0.1' />
              <stop offset='1' stopColor='var(--color-cyan)' stopOpacity='0.32' />
            </linearGradient>
          </defs>
          <rect
            x={x}
            y={y}
            width={width}
            height={course}
            rx='12'
            filter={`url(#${shadowId})`}
            className='fill-surface stroke-ink/6 dark:stroke-ink/12'
          />
          <rect x={x} y={y} width={width} height={course} rx='12' fill={`url(#${faceId})`} />
          <rect x={x} y={y + course - 5} width={width} height='5' rx='2.5' className='fill-cyan/35' />
          {layout.hasNumbers && (
            <text x={x + 16} y={middle + 5} className='fill-ink/45 font-code text-[13.5px] font-semibold'>
              {index + 1}
            </text>
          )}
          <text
            x={x + (layout.hasNumbers ? 36 : 20)}
            y={middle + 5}
            className='fill-ink font-text text-[15px] font-semibold'
          >
            {part.name}
          </text>
          <HoldsCheck x={x + width - 22} y={middle - 1} />
        </g>
      </Part>
    </>
  );
};
