import { Commit, Rail } from '@/figure/drawings/history';
import type { Box } from '@/figure/look/point';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';

export type HistoryLayout = { outline: Box; rail: { from: number; to: number; y: number } };

export type Bead = { x: number; label?: string; step: number; delay?: number };

interface HistoryProps {
  layout: HistoryLayout;
  step: number;
  beads: Bead[];
}

export const History = ({ layout, step, beads }: HistoryProps) => (
  <>
    <OwnerOutline {...layout.outline} owner='project' label='history' delay={150} steps={[step]} />
    <Rail d={`M ${layout.rail.from} ${layout.rail.y} H ${layout.rail.to}`} comets={1} delay={300} steps={[step]} />
    {beads.map((bead, index) => (
      <Commit
        key={bead.x}
        x={bead.x}
        y={layout.rail.y}
        label={bead.label}
        delay={bead.delay ?? 400 + index * 90}
        steps={[bead.step]}
      />
    ))}
  </>
);
