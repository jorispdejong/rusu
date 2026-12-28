import type { Point } from '@/figure/look/point';

const CROSS_ARM = 7;
const RETURN_END = 4.5;

const RETURN_DASH = '5 5';

export type WriteBack = { d: string; end: Point; cross: Point };

interface StruckReturnProps extends WriteBack {
  delay?: number;
}

export const StruckReturn = ({ d, end, cross, delay = 0 }: StruckReturnProps) => (
  <g data-act='' style={{ animation: `figure-enter 700ms var(--ease-settle) ${delay}ms both` }}>
    <path
      d={d}
      fill='none'
      strokeWidth='2'
      strokeLinecap='round'
      strokeDasharray={RETURN_DASH}
      className='stroke-ink/40'
    />
    <circle cx={end.x} cy={end.y} r={RETURN_END} className='fill-ink/40' />
    <circle cx={cross.x} cy={cross.y} r={CROSS_ARM + 4} className='fill-surface' />
    <path
      d={`M ${cross.x - CROSS_ARM} ${cross.y - CROSS_ARM} L ${cross.x + CROSS_ARM} ${cross.y + CROSS_ARM} M ${cross.x - CROSS_ARM} ${cross.y + CROSS_ARM} L ${cross.x + CROSS_ARM} ${cross.y - CROSS_ARM}`}
      fill='none'
      strokeWidth='2.4'
      strokeLinecap='round'
      className='stroke-ink/70'
    />
  </g>
);
