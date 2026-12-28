import { type Bend, flowPath } from '@/figure/drawings/flow';
import { drawable } from '@/figure/look/motion';

const FLAG_WIDTH = 4;
const FLAG_RUN_MS = 650;
const FLAG_AFTER_MS = 250;
const FLAG_STAYS_MS = 1500;

export const FLAG_LANDS_MS = FLAG_AFTER_MS + FLAG_RUN_MS;

export const FlagRun = ({ from, to, via }: Bend) => (
  <path
    aria-hidden='true'
    data-act=''
    d={flowPath(from, to, via)}
    {...drawable}
    fill='none'
    strokeWidth={FLAG_WIDTH}
    strokeLinecap='round'
    className='stroke-coral'
    style={{
      animation: `figure-draw ${FLAG_RUN_MS}ms var(--ease-settle) ${FLAG_AFTER_MS}ms both, figure-gone 500ms ease-in ${FLAG_LANDS_MS + FLAG_STAYS_MS}ms forwards`,
    }}
  />
);
