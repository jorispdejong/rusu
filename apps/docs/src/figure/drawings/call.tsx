import { FADE, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';

const RING = 8;

interface CallProps {
  x: number;
  y: number;
  delay?: number;
  steps?: number[];
}

export const Call = ({ x, y, delay = 0, steps }: CallProps) => (
  <Part steps={steps}>
    <g className={FADE} style={at(delay)}>
      <circle
        cx={x}
        cy={y}
        r={RING}
        fill='none'
        strokeWidth='1.5'
        data-alive=''
        className='origin-center animate-[figure-ping_2.4s_ease-out_infinite] stroke-coral [transform-box:fill-box]'
      />
      <circle cx={x} cy={y} r={RING} strokeWidth='2' className='fill-surface stroke-coral' />
      <circle cx={x} cy={y} r='3' className='fill-coral' />
    </g>
  </Part>
);
