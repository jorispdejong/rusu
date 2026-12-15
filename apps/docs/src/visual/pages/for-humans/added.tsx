'use client';

import { type ReactNode, useContext } from 'react';

import { PlayContext } from '@/figure/player/player-context';

const HALO = 7;
const POP_DELAY_MS = 250;

type Box = { x: number; y: number; width: number; height: number };

interface AddedProps {
  step: number;
  box: Box;
  corner?: number;
  children: ReactNode;
}

export const Added = ({ step, box, corner = 16, children }: AddedProps) => {
  const { step: shown, story } = useContext(PlayContext);
  const isNew = shown === step;

  return (
    <g>
      {isNew && (
        <rect
          key={`halo-${story}`}
          aria-hidden='true'
          data-act=''
          x={box.x - HALO}
          y={box.y - HALO}
          width={box.width + HALO * 2}
          height={box.height + HALO * 2}
          rx={corner + HALO}
          strokeWidth='2.5'
          className='fill-mint/30 stroke-mint'
          style={{ animation: `figure-flash 2600ms ease-out ${POP_DELAY_MS}ms both` }}
        />
      )}
      <g
        key={isNew ? `new-${story}` : 'standing'}
        data-act={isNew ? '' : undefined}
        className='origin-center [transform-box:fill-box]'
        style={isNew ? { animation: `figure-pop 700ms var(--ease-spring) ${POP_DELAY_MS}ms both` } : undefined}
      >
        {children}
      </g>
    </g>
  );
};
