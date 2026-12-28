import { OWNER_COLOUR } from '@/figure/look/owner';
import type { Box } from '@/figure/look/point';

export const WORK_CORNER = 18;

interface WorkBoxProps {
  box: Box;
}

export const WorkBox = ({ box }: WorkBoxProps) => (
  <>
    <rect {...box} rx={WORK_CORNER} className='fill-surface' />
    <rect
      {...box}
      rx={WORK_CORNER}
      fill={OWNER_COLOUR.project}
      fillOpacity='0.05'
      stroke={OWNER_COLOUR.project}
      strokeOpacity='0.4'
      strokeWidth='1.2'
    />
  </>
);
