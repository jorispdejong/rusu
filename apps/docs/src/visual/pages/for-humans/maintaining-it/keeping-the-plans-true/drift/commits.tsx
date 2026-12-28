import { TRAVEL_MS } from '@/figure/acts/travel';
import { Commit, type CommitKind, Rail } from '@/figure/drawings/history';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';

import { COMMITS, type Layout, commitAt } from './scene';

const BEAD_AFTER_MS = TRAVEL_MS + 150;

type HistoryCommit = {
  index: number;
  kinds: Array<{ from: number; kind: CommitKind }>;
};

interface HistoryProps {
  layout: Layout;
  commits: HistoryCommit[];
  steps: number[];
}

export const History = ({ layout, commits, steps }: HistoryProps) => (
  <>
    <Rail d={layout.history.d} comets={1} periodMs={7000} delay={300} steps={steps} />
    <Part steps={steps}>
      <FigureText x={layout.history.label.x} y={layout.history.label.y} kind='caps' className='fill-ink/50' delay={400}>
        history
      </FigureText>
    </Part>
    {commits.map(commit => {
      const spot = commitAt(layout, commit.index);
      const first = commit.kinds[0]?.from ?? 1;
      const isLanding = first > 1;
      return (
        <Part key={commit.index} steps={[first]}>
          {commit.kinds.map((phase, order) => {
            const next = commit.kinds[order + 1]?.from;
            return (
              <StepGate key={phase.from} from={phase.from} until={next}>
                <Commit
                  {...spot}
                  kind={phase.kind}
                  label={COMMITS[commit.index]}
                  delay={order === 0 ? (isLanding ? BEAD_AFTER_MS : 600 + commit.index * 120) : 0}
                />
              </StepGate>
            );
          })}
        </Part>
      );
    })}
  </>
);
