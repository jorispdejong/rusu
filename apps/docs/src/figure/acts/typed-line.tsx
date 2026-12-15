import type { CSSProperties } from 'react';

import { cn } from '@rusu/ui/class-names';

import { monoWidth } from '@/figure/look/text-width';

export const KEY_MS = 34;
const CARET_BLINKS = 3;
const BLINK_MS = 1000;

export const typingMs = (text: string, msPerKey = KEY_MS): number => text.length * msPerKey;

const LOOKS = {
  mono: 'font-code font-medium fill-ink',
  text: 'font-text font-medium fill-ink',
} as const;

export type TypedLook = keyof typeof LOOKS;

interface TypedLineProps {
  x: number;
  y: number;
  text: string;
  size?: number;
  look?: TypedLook;
  delay?: number;
  msPerKey?: number;
  hasCaret?: boolean;
  className?: string;
}

export const TypedLine = ({
  x,
  y,
  text,
  size = 14,
  look = 'mono',
  delay = 0,
  msPerKey = KEY_MS,
  hasCaret = look === 'mono',
  className,
}: TypedLineProps) => {
  const keys = [...text];
  const typing = typingMs(text, msPerKey);
  const caretStyle = {
    '--caret-reach': `${monoWidth(text, size)}px`,
    animation: [
      `figure-caret-walk ${typing}ms steps(${Math.max(keys.length, 1)}, end) ${delay}ms both`,
      `figure-caret-blink ${BLINK_MS}ms linear ${delay + typing}ms ${CARET_BLINKS}`,
      `figure-gone 300ms ease-out ${delay + typing + CARET_BLINKS * BLINK_MS}ms forwards`,
    ].join(', '),
  } as CSSProperties;

  return (
    <g>
      <text x={x} y={y} className={cn(LOOKS[look], className)} style={{ fontSize: size, whiteSpace: 'pre' }}>
        {keys.map((key, order) => (
          <tspan
            key={order}
            data-act=''
            style={{ animation: `figure-key 1ms linear ${delay + order * msPerKey}ms both` }}
          >
            {key}
          </tspan>
        ))}
      </text>
      {hasCaret && (
        <rect
          aria-hidden='true'
          data-act=''
          x={x + 1}
          y={y - size * 0.82}
          width={Math.max(2, size * 0.14)}
          height={size * 1.06}
          rx='1'
          className='fill-coral'
          style={caretStyle}
        />
      )}
    </g>
  );
};
