import { type CSSProperties, type ReactNode, useId } from 'react';

import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import './calendar.css';

const LEAVING_SCALE = 1.7;

interface ZoomProps {
  step: number;
  until?: number;
  stage: Box;
  cameFrom?: Box;
  goesInto?: Box;
  children: ReactNode;
}

const middleOf = ({ x, y, width, height }: Box): string => `${x + width / 2}px ${y + height / 2}px`;

const arriving = (stage: Box, cameFrom: Box): CSSProperties => {
  const scale = cameFrom.width / stage.width;
  return {
    '--zoom-from': `translate(${cameFrom.x - stage.x * scale}px, ${cameFrom.y - stage.y * scale}px) scale(${scale})`,
    animation: 'calendar-zoom 1100ms var(--ease-settle) both',
  } as CSSProperties;
};

export const Zoom = ({ step, until, stage, cameFrom, goesInto, children }: ZoomProps) => {
  const clipId = useId();

  return (
    <g clipPath={`url(#${clipId})`}>
      <defs>
        <clipPath id={clipId}>
          <rect {...stage} />
        </clipPath>
      </defs>
      <Part steps={[step]} until={until}>
        <g
          data-zoom=''
          style={goesInto && ({ '--zoom-into': LEAVING_SCALE, transformOrigin: middleOf(goesInto) } as CSSProperties)}
        >
          <g data-act='' style={cameFrom && arriving(stage, cameFrom)}>
            {children}
          </g>
        </g>
      </Part>
    </g>
  );
};
