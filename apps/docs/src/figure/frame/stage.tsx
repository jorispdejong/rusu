import type { CSSProperties, ReactNode } from 'react';

import { cn } from '@rusu/ui/class-names';

const POOL =
  'pointer-events-none absolute aspect-square animate-breathe rounded-full bg-radial-[circle_farthest-corner_at_50%_50%] to-transparent to-66%';

const ROOM_UNDER_THE_DRAWING = '178px';

interface StageProps {
  drawingFloor: string;
  children: ReactNode;
}

export const Stage = ({ drawingFloor, children }: StageProps) => (
  <div className='relative isolate overflow-clip rounded-[26px] bg-linear-135 from-mint/45 via-cyan/12 via-50% to-blue/14 ring-1 ring-ink/5 xl:rounded-[40px] dark:from-mint/60 dark:via-cyan/8 dark:to-blue/10'>
    <div aria-hidden='true' className={cn(POOL, '-bottom-[30%] -left-[18%] w-[70%] from-mint/90 dark:from-mint/80')} />
    <div aria-hidden='true' className={cn(POOL, '-top-[35%] right-[-10%] w-[60%] from-cyan/22 dark:from-cyan/12')} />
    <div aria-hidden='true' className={cn(POOL, 'top-[10%] left-[30%] w-[45%] from-white/70 dark:from-blue/8')} />
    <div
      style={{ '--drawing-floor': drawingFloor, '--room-under-the-drawing': ROOM_UNDER_THE_DRAWING } as CSSProperties}
      className='@container relative flex max-h-[max(calc(100svh-var(--site-header-height,0px)),calc(var(--drawing-floor)+var(--room-under-the-drawing)))] flex-col px-3 pt-5 pb-5 sm:px-6 xl:block xl:max-h-none xl:px-9 xl:pt-9 xl:pb-8'
    >
      {children}
    </div>
  </div>
);
