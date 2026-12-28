import { type PlanState, PlanTree } from '@/figure/drawings/plan-tree';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';
import { capsuleBox } from '@/visual/pages/for-humans/parts';
import { CAPSULE_CORNER } from '@/visual/pages/for-humans/what-a-project-holds/plan-folders/scope-ring';

import { MARKERS_STEP } from './readme-steps';

const MARKERS: Array<{ label: string; meaning: string; state: PlanState; isExtra?: boolean }> = [
  { label: '[ ]', meaning: 'not started', state: 'open' },
  { label: '[~]', meaning: 'in progress', state: 'started' },
  { label: '[x]', meaning: 'done', state: 'done' },
  { label: '[!]', meaning: 'blocked', state: 'blocked' },
  { label: '[+]', meaning: 'optional extra', state: 'open', isExtra: true },
];

export type LegendColumns = { first: number; second: number };

const LEGEND_DROP = 189;
const LEGEND_ROW = 34;
const LEGEND_COLUMNS = 2;
export const LEGEND_COLUMN_AT: Record<'wide' | 'tall', LegendColumns> = {
  wide: { first: 10, second: 160 },
  tall: { first: 22, second: 186 },
};
const MEANING_GAP = 10;
const MEANING_DROP = 20;

const legendOf = (outline: Box, columns: LegendColumns) =>
  MARKERS.map((marker, index) => {
    const column = index % LEGEND_COLUMNS === 0 ? columns.first : columns.second;
    const left = outline.x + column;
    const y = outline.y + LEGEND_DROP + Math.floor(index / LEGEND_COLUMNS) * LEGEND_ROW;
    const half = capsuleBox({ x: 0, y, label: marker.label }).width / 2;

    return {
      ...marker,
      plan: { id: `marker-${index}`, label: marker.label, x: left + half, y, state: marker.state },
      meaningAt: { x: left + half * 2 + MEANING_GAP, y: y + MEANING_DROP },
    };
  });

interface MarkerLegendProps {
  outline: Box;
  columns: LegendColumns;
}

export const MarkerLegend = ({ outline, columns }: MarkerLegendProps) => (
  <>
    {legendOf(outline, columns).map(({ plan, meaning, meaningAt, isExtra }) => (
      <Added key={plan.id} step={MARKERS_STEP} box={capsuleBox(plan)} corner={CAPSULE_CORNER}>
        <g opacity={isExtra ? 0.55 : 1}>
          <PlanTree plans={[plan]} steps={[MARKERS_STEP]} />
        </g>
        <Part steps={[MARKERS_STEP]}>
          <FigureText x={meaningAt.x} y={meaningAt.y} kind='note'>
            {meaning}
          </FigureText>
        </Part>
      </Added>
    ))}
  </>
);
