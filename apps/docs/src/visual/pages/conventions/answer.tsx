import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { CHOICE_WIDTH } from '@/figure/choice';
import { SoftShadow } from '@/figure/depth';
import { APPEAR, at } from '@/figure/motion';

const HEIGHT = 32;
const HALF = CHOICE_WIDTH / 2;

export type Said = 'yes' | 'no' | 'unsaid';

interface AnswerProps {
  x: number;
  y: number;
  said: Said;
  delay?: number;
}

export const Answer = ({ x, y, said, delay = 0 }: AnswerProps) => {
  const shadowId = useId();
  const options = [
    { word: 'yes', left: x + 3 },
    { word: 'no', left: x + HALF },
  ];

  return (
    <g className={APPEAR} style={at(delay)}>
      <defs>
        <SoftShadow id={shadowId} lift={6} blur={8} />
      </defs>
      <rect
        x={x}
        y={y}
        width={CHOICE_WIDTH}
        height={HEIGHT}
        rx={HEIGHT / 2}
        filter={`url(#${shadowId})`}
        className='fill-surface stroke-ink/8 dark:stroke-ink/14'
      />
      {options.map(option => {
        const isSaid = option.word === said;
        return (
          <g key={option.word}>
            {isSaid && (
              <rect
                x={option.left}
                y={y + 3}
                width={HALF - 3}
                height={HEIGHT - 6}
                rx={(HEIGHT - 6) / 2}
                className='origin-center fill-ink [transform-box:fill-box]'
                style={{ animation: 'figure-pop 600ms var(--ease-spring) both' }}
              />
            )}
            <text
              x={option.left + (HALF - 3) / 2}
              y={y + 21}
              textAnchor='middle'
              className={cn('font-text text-[13.5px]', isSaid ? 'fill-surface font-bold' : 'fill-ink/55 font-semibold')}
            >
              {option.word}
            </text>
          </g>
        );
      })}
    </g>
  );
};
