import { cn } from '@rusu/ui/class-names';

import { APPEAR, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import { TypedLine } from '@/figure/typed-line';

export const TRIGGER_HEIGHT = 40;
const TEXT_INSET = 16;
const BASELINE = 25;
const SANS_UNIT = 7.3;
const TYPE_AFTER = 260;
const STRIKE_MS = 520;

export const sansWidth = (text: string): number => Math.round(text.length * SANS_UNIT);

export const linkEnd = (x: number, width: number, y: number) => ({ x: x + width - 16, y: y + TRIGGER_HEIGHT / 2 });

interface TriggerRowProps {
  x: number;
  y: number;
  width: number;
  text: string;
  isStruck?: boolean;
  isFull?: boolean;
  isTyped?: boolean;
  isFixed?: boolean;
  delay?: number;
  steps?: number[];
  until?: number;
}

export const TriggerRow = ({
  x,
  y,
  width,
  text,
  isStruck = false,
  isFull = false,
  isTyped = false,
  isFixed = false,
  delay = 0,
  steps,
  until,
}: TriggerRowProps) => {
  const textLook = cn('font-text text-[14.5px] font-medium', isFull || isFixed ? 'fill-ink' : 'fill-ink/80');
  const hasLink = !isFull && !isStruck;

  return (
    <Part steps={steps} until={until}>
      <g className={APPEAR} style={at(delay)}>
        <g opacity={isStruck ? 0.45 : 1}>
          <rect
            x={x}
            y={y}
            width={width}
            height={TRIGGER_HEIGHT}
            rx='12'
            className={cn(
              isStruck && 'fill-none stroke-ink/30',
              !isStruck && !isFixed && 'fill-ink/[0.035] dark:fill-ink/[0.06]',
              isFixed && 'fill-blue/[0.07] stroke-blue/35 dark:fill-blue/[0.12]',
            )}
            strokeDasharray={isStruck ? '5 5' : undefined}
          />
          {isTyped ? (
            <TypedLine
              x={x + TEXT_INSET}
              y={y + BASELINE}
              text={text}
              size={14.5}
              look='text'
              delay={delay + TYPE_AFTER}
              className={textLook}
            />
          ) : (
            <text x={x + TEXT_INSET} y={y + BASELINE} className={textLook}>
              {text}
            </text>
          )}
          {isStruck && (
            <line
              x1={x + TEXT_INSET - 3}
              x2={x + TEXT_INSET + sansWidth(text) + 3}
              y1={y + BASELINE - 5}
              y2={y + BASELINE - 5}
              pathLength={1}
              strokeDasharray={1}
              strokeWidth='1.5'
              data-act=''
              className='stroke-ink'
              style={{ animation: `figure-draw ${STRIKE_MS}ms var(--ease-settle) ${delay}ms both` }}
            />
          )}
          {hasLink && (
            <g transform={`translate(${x + width - 16} ${y + TRIGGER_HEIGHT / 2})`}>
              <circle r='6' className={isFixed ? 'fill-blue/20' : 'fill-cyan/20'} />
              <circle r='3' className={isFixed ? 'fill-blue' : 'fill-cyan'} />
            </g>
          )}
        </g>
      </g>
    </Part>
  );
};
