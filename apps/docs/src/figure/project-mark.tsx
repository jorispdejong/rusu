import Image, { type StaticImageData } from 'next/image';
import { type CSSProperties, useId } from 'react';

interface ProjectMarkProps {
  x: number;
  y: number;
  size: number;
  mark: StaticImageData;
  driftSeconds?: number;
}

export const ProjectMark = ({ x, y, size, mark, driftSeconds = 16 }: ProjectMarkProps) => {
  const shadowId = useId();
  const drift = {
    '--drift-seconds': `${driftSeconds}s`,
    '--drift-x': '0px',
    '--drift-y': '-8px',
    '--drift-turn': '14deg',
  } as CSSProperties;

  return (
    <g aria-hidden='true'>
      <defs>
        <radialGradient id={shadowId}>
          <stop offset='0' stopColor='var(--color-night)' style={{ stopOpacity: 'var(--figure-shadow)' }} />
          <stop offset='1' stopColor='var(--color-night)' stopOpacity='0' />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y + size * 0.56} rx={size * 0.38} ry={size * 0.06} fill={`url(#${shadowId})`} />
      <foreignObject x={x - size / 2} y={y - size / 2} width={size} height={size}>
        <Image
          src={mark}
          alt=''
          width={size}
          height={size}
          data-alive=''
          className='size-full animate-drift'
          style={drift}
        />
      </foreignObject>
    </g>
  );
};
