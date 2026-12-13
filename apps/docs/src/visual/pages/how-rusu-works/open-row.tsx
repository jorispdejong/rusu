import { OUTSIDE_DASH } from '@/figure/owner';

const HEIGHT = 40;
const NAME_INSET = 18;
const BASELINE = 25;

interface OpenRowProps {
  x: number;
  y: number;
  width: number;
  text: string;
}

export const OpenRow = ({ x, y, width, text }: OpenRowProps) => (
  <g>
    <rect
      x={x}
      y={y}
      width={width}
      height={HEIGHT}
      rx='12'
      fill='none'
      strokeWidth='1.5'
      strokeDasharray={OUTSIDE_DASH}
      className='stroke-ink/40'
    />
    <text x={x + NAME_INSET} y={y + BASELINE} className='fill-ink/60 font-code text-[14px] font-semibold'>
      {text}
    </text>
  </g>
);
