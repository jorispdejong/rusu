import { cn } from '@rusu/ui/class-names';

import { monoWidth, textWidth } from '@/figure/look/text-width';

import { TypedLine, type TypedLook } from './typed-line';

const STRIKE_MS = 420;
const LEAVE_AFTER = 760;
const LEAVE_MS = 420;
const TYPE_AFTER = 980;

export const REWRITE_MS = TYPE_AFTER;

const LOOKS: Record<TypedLook, string> = {
  mono: 'font-code font-medium',
  text: 'font-text font-medium',
};

interface RewriteProps {
  x: number;
  y: number;
  before: string;
  after: string;
  size?: number;
  look?: TypedLook;
  delay?: number;
  className?: string;
  afterClassName?: string;
}

export const Rewrite = ({
  x,
  y,
  before,
  after,
  size = 14,
  look = 'mono',
  delay = 0,
  className,
  afterClassName,
}: RewriteProps) => {
  const strikeWidth = look === 'mono' ? monoWidth(before, size) : textWidth(before, size);

  return (
    <g>
      <g
        data-act=''
        style={{ animation: `figure-leave ${LEAVE_MS}ms var(--ease-settle) ${delay + LEAVE_AFTER}ms both` }}
      >
        <text x={x} y={y} className={cn('fill-ink/70', LOOKS[look], className)} style={{ fontSize: size }}>
          {before}
        </text>
        <line
          x1={x - 2}
          x2={x + strikeWidth + 2}
          y1={y - size * 0.32}
          y2={y - size * 0.32}
          pathLength={1}
          strokeDasharray={1}
          strokeWidth='1.6'
          data-act=''
          className='stroke-ink/70'
          style={{ animation: `figure-draw ${STRIKE_MS}ms var(--ease-settle) ${delay}ms both` }}
        />
      </g>
      <TypedLine
        x={x}
        y={y}
        text={after}
        size={size}
        look={look}
        delay={delay + TYPE_AFTER}
        className={cn(className, afterClassName)}
      />
    </g>
  );
};
