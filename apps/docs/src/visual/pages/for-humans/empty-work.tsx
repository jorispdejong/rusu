import { OWNER_COLOUR } from '@/figure/look/owner';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

interface EmptyWorkProps {
  box: Box;
  step: number;
}

export const EmptyWork = ({ box, step }: EmptyWorkProps) => (
  <Part steps={[step]}>
    <rect {...box} rx='18' className='fill-surface' />
    <rect
      {...box}
      rx='18'
      fill={OWNER_COLOUR.project}
      fillOpacity='0.05'
      stroke={OWNER_COLOUR.project}
      strokeOpacity='0.4'
      strokeWidth='1.2'
    />
  </Part>
);
