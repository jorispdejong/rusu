import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';

import { CARD_INSET } from './card';

export type Field = { name: string; value: string; isEmpty?: boolean };

const ROW = 27;
const STAGGER = 90;
const BOTTOM = 24;

export const fieldsHigh = (drop: number, count: number): number => drop + (count - 1) * ROW + BOTTOM;

interface FieldsProps {
  box: Box;
  fields: Field[];
  drop: number;
  inset: number;
}

export const Fields = ({ box, fields, drop, inset }: FieldsProps) =>
  fields.map(({ name, value, isEmpty }, index) => {
    const y = box.y + drop + index * ROW;
    const delay = 300 + index * STAGGER;
    return (
      <g key={name}>
        <FigureText x={box.x + CARD_INSET} y={y} kind='path' className='fill-blue' delay={delay}>
          {name}
        </FigureText>
        <FigureText
          x={box.x + CARD_INSET + inset}
          y={y}
          kind='note'
          className={isEmpty ? undefined : 'fill-ink'}
          delay={delay + 60}
        >
          {value}
        </FigureText>
      </g>
    );
  });
