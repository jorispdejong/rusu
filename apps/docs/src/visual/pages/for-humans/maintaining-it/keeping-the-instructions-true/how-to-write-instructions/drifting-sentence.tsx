import { FlipMark, Mark } from '@/figure/acts/flip';
import { Rewrite } from '@/figure/acts/rewrite';
import type { LineBox } from '@/figure/drawings/sheet-layout';
import { OnStep, StepGate } from '@/figure/player/step-gate';
import {
  RULE_LOOK,
  markOf,
  textAt,
} from '@/visual/pages/for-humans/maintaining-it/keeping-the-instructions-true/manual-row';

const OLD = 'files are checked for size';

const NEW = 'files are checked for size and type';

interface DriftingSentenceProps {
  line: LineBox;
}

export const DriftingSentence = ({ line }: DriftingSentenceProps) => {
  const text = textAt(line);
  const mark = markOf(line);

  return (
    <g>
      <StepGate until={4}>
        <text {...text} className={RULE_LOOK}>
          {OLD}
        </text>
      </StepGate>
      <OnStep at={[4]}>
        <Rewrite {...text} before={OLD} after={NEW} look='text' delay={250} className='fill-ink/85' />
      </OnStep>
      <StepGate from={5}>
        <text {...text} className={RULE_LOOK}>
          {NEW}
        </text>
      </StepGate>
      <StepGate until={3}>
        <Mark {...mark} kind='holds' />
      </StepGate>
      <OnStep at={[3]}>
        <FlipMark {...mark} from='holds' to='stale' delay={500} />
      </OnStep>
      <OnStep at={[4]}>
        <Mark {...mark} kind='stale' />
      </OnStep>
      <OnStep at={[5]}>
        <FlipMark {...mark} from='stale' to='holds' delay={300} />
      </OnStep>
      <StepGate from={6}>
        <Mark {...mark} kind='holds' />
      </StepGate>
    </g>
  );
};
