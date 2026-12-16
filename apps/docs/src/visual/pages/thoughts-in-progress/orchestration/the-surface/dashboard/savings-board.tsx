import { Place } from '@/figure/drawings/place';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';
import type { Box } from '@/visual/pages/thoughts-in-progress/orchestration/parts';

const MONTHS = [
  { name: 'Jan', share: 0.3 },
  { name: 'Feb', share: 0.48 },
  { name: 'Mar', share: 0.7 },
  { name: 'Apr', share: 1 },
];

const BAR_WIDTH = 34;
const BAR_HEIGHT = 124;
const SIDE = 24;
const BASE_INSET = 44;
const LABEL_INSET = 20;

interface SavingsBoardProps {
  box: Box;
  steps: number[];
}

export const SavingsBoard = ({ box, steps }: SavingsBoardProps) => {
  const base = box.y + box.height - BASE_INSET;
  const pitch = (box.width - SIDE * 2) / MONTHS.length;

  return (
    <Part steps={steps}>
      <Place {...box} name='saved for the move' />
      {MONTHS.map(({ name, share }, index) => {
        const middle = box.x + SIDE + pitch * (index + 0.5);
        const height = BAR_HEIGHT * share;
        return (
          <g key={name}>
            <rect
              x={middle - BAR_WIDTH / 2}
              y={base - height}
              width={BAR_WIDTH}
              height={height}
              rx='9'
              className={`fill-cyan ${APPEAR}`}
              style={at(300 + index * 160)}
            />
            <FigureText x={middle} y={base + LABEL_INSET} kind='note' anchor='middle' delay={300 + index * 160}>
              {name}
            </FigureText>
          </g>
        );
      })}
    </Part>
  );
};
