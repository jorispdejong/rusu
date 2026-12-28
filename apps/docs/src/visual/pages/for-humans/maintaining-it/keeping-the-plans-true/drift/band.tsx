import { FADE, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { monoWidth } from '@/figure/look/text-width';

const BAND_NAME = 'coverage.json';
const NAME_SIZE = 15;

interface BandProps {
  band: Box;
}

export const Band = ({ band }: BandProps) => {
  const labelWidth = monoWidth(BAND_NAME, NAME_SIZE) + 24;
  return (
    <g className={FADE} style={at(100)}>
      <rect
        {...band}
        rx='18'
        strokeWidth='1.8'
        strokeDasharray='6 6'
        className='fill-mint/[0.07] stroke-[color-mix(in_oklab,var(--color-mint)_70%,var(--color-cyan))]'
      />
      <rect x={band.x + 16} y={band.y - 13} width={labelWidth} height='26' rx='13' className='fill-surface' />
      <text x={band.x + 28} y={band.y + 5} className='fill-ink font-code text-[15px] font-semibold'>
        {BAND_NAME}
      </text>
    </g>
  );
};
