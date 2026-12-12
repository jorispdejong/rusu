import Image, { type StaticImageData } from 'next/image';
import type { CSSProperties } from 'react';

import { cn } from '@rusu/ui/class-names';

const ARRIVAL_STEP_MILLISECONDS = 70;
const DRIFT_SECONDS = [13, 17, 11, 19, 15, 21];
const DRIFT_OFFSETS = [
  [6, -14, 8],
  [-8, -10, -6],
  [10, 8, 5],
  [-6, 12, -9],
  [4, -18, 7],
  [-10, -6, -5],
] as const;

interface FloatingMarkProps {
  image: StaticImageData;
  size: number;
  degrees: number;
  order: number;
  isInkDrawing?: boolean;
  className?: string;
  style: CSSProperties;
}

export const FloatingMark = ({ image, size, degrees, order, isInkDrawing, className, style }: FloatingMarkProps) => {
  const drift = DRIFT_OFFSETS[order % DRIFT_OFFSETS.length]!;
  const driftStyle = {
    '--drift-seconds': `${DRIFT_SECONDS[order % DRIFT_SECONDS.length]}s`,
    '--drift-x': `${drift[0]}px`,
    '--drift-y': `${drift[1]}px`,
    '--drift-turn': `${drift[2]}deg`,
  } as CSSProperties;

  return (
    <span className={className} style={style}>
      <span className='block animate-arrive' style={{ animationDelay: `${order * ARRIVAL_STEP_MILLISECONDS}ms` }}>
        <span className='block origin-top-left' style={{ rotate: `${degrees}deg` }}>
          <span className='block transition-[rotate] duration-700 ease-out group-data-near/mark:rotate-90'>
            <Image
              src={image}
              alt=''
              width={size}
              height={size}
              loading='eager'
              className={cn('max-w-none animate-drift', isInkDrawing && 'dark:hue-rotate-180 dark:invert')}
              style={driftStyle}
            />
          </span>
        </span>
      </span>
    </span>
  );
};
