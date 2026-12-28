import { Travel } from '@/figure/acts/travel';
import type { Point } from '@/figure/look/point';

const GHOST_DASH = '5 5';
const TRAVEL_STAGGER = 140;
const TRAVELLER = 8;

interface LineProps {
  d: string;
}

export const GhostRail = ({ d }: LineProps) => (
  <path
    d={d}
    fill='none'
    strokeWidth='2'
    strokeLinecap='round'
    strokeDasharray={GHOST_DASH}
    className='stroke-ink/30'
  />
);

export const LostLink = ({ d }: LineProps) => (
  <path
    d={d}
    pathLength={1}
    strokeDasharray='0.02 0.025'
    fill='none'
    strokeWidth='2.2'
    strokeLinecap='round'
    data-act=''
    className='stroke-coral'
    style={{ animation: 'figure-enter 700ms var(--ease-settle) 200ms both' }}
  />
);

interface TravellersProps {
  from: Point[];
  to: Point;
}

export const Travellers = ({ from, to }: TravellersProps) => (
  <>
    {from.map((start, order) => (
      <Travel key={`${start.x}-${start.y}`} from={start} to={to} delay={order * TRAVEL_STAGGER}>
        <circle cx={to.x} cy={to.y} r={TRAVELLER} className='fill-cyan' />
      </Travel>
    ))}
  </>
);
