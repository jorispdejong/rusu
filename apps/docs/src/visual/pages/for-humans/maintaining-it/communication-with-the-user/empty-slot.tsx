import { OUTSIDE_DASH } from '@/figure/look/owner';
import type { Box } from '@/figure/look/point';

interface EmptySlotProps {
  box: Box;
  corner?: number;
}

export const EmptySlot = ({ box, corner = 10 }: EmptySlotProps) => (
  <rect {...box} rx={corner} fill='none' strokeWidth='1.4' strokeDasharray={OUTSIDE_DASH} className='stroke-ink/40' />
);
