import { Rewrite } from '@/figure/acts/rewrite';
import { TypedLine } from '@/figure/acts/typed-line';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import { PoppedNote } from '@/visual/pages/for-humans/what-a-project-holds/plan-folders/popped-note';

import { FINISHED_STEP, FLIGHT_STEP, FRAMED_STEP, FROM_FINISHED, FROM_FLIGHT } from './life-steps';

const PROBLEM = 'customers want money back';
const SOLUTION = 'pay back to the card';
const FIRST_STEP = 'pay back';
const SECOND_STEP = 'send a receipt';

const SECTION_INSET = 26;
const LINE_INSET = 40;
const LINE_SIZE = 14;

const SECTIONS = {
  whatWhy: 78,
  problem: 101,
  approach: 130,
  solution: 153,
  steps: 182,
  emptyTop: 192,
  first: 207,
  second: 230,
};

const EMPTY_HEIGHT = 46;

const STATES = [
  { name: 'framed', step: FRAMED_STEP, steps: [FRAMED_STEP], until: FLIGHT_STEP },
  { name: 'in progress', step: FLIGHT_STEP, steps: [FLIGHT_STEP], until: FINISHED_STEP },
  { name: 'finished', step: FINISHED_STEP, steps: FROM_FINISHED },
];

const STATE_BASELINE = 31;

interface StepLineProps {
  x: number;
  y: number;
  marker: string;
  text: string;
}

const StepLine = ({ x, y, marker, text }: StepLineProps) => (
  <text x={x} y={y} className='fill-ink font-code font-medium' style={{ fontSize: LINE_SIZE }}>
    {marker} {text}
  </text>
);

interface PlanSectionsProps {
  sheet: Box;
}

export const PlanSections = ({ sheet }: PlanSectionsProps) => {
  const left = sheet.x + SECTION_INSET;
  const right = sheet.x + sheet.width - SECTION_INSET;
  const line = sheet.x + LINE_INSET;
  const row = (key: keyof typeof SECTIONS) => sheet.y + SECTIONS[key];

  return (
    <>
      <FigureText x={left} y={row('whatWhy')}>
        What &amp; why
      </FigureText>
      <FigureText x={line} y={row('problem')} kind='note'>
        {PROBLEM}
      </FigureText>
      <FigureText x={left} y={row('approach')}>
        Approach
      </FigureText>
      <StepGate until={FLIGHT_STEP}>
        <text
          x={line}
          y={row('solution')}
          className='fill-ink/60 font-code font-medium'
          style={{ fontSize: LINE_SIZE }}
        >
          TBD
        </text>
      </StepGate>
      <Part steps={FROM_FLIGHT}>
        <Rewrite x={line} y={row('solution')} before='TBD' after={SOLUTION} look='text' delay={300} />
      </Part>
      <FigureText x={left} y={row('steps')}>
        Steps
      </FigureText>
      <Part steps={[FRAMED_STEP]} until={FLIGHT_STEP}>
        <rect
          x={left}
          y={row('emptyTop')}
          width={right - left}
          height={EMPTY_HEIGHT}
          rx='10'
          fill='none'
          strokeWidth='1.4'
          strokeDasharray='3 5'
          strokeLinecap='round'
          className='stroke-ink/25'
        />
      </Part>
      <Part steps={FROM_FLIGHT}>
        <TypedLine x={line} y={row('first')} text={`[x] ${FIRST_STEP}`} delay={1500} hasCaret={false} />
      </Part>
      <Part steps={[FLIGHT_STEP]} until={FINISHED_STEP}>
        <TypedLine x={line} y={row('second')} text={`[ ] ${SECOND_STEP}`} delay={1900} hasCaret={false} />
      </Part>
      <Part steps={FROM_FINISHED}>
        <Added step={FINISHED_STEP} box={{ x: line - 6, y: row('second') - 17, width: 150, height: 24 }} corner={8}>
          <StepLine x={line} y={row('second')} marker='[x]' text={SECOND_STEP} />
        </Added>
      </Part>
    </>
  );
};

interface PlanStateTagProps {
  sheet: Box;
}

export const PlanStateTag = ({ sheet }: PlanStateTagProps) => (
  <>
    {STATES.map(state => (
      <PoppedNote
        key={state.name}
        text={state.name}
        right={sheet.x + sheet.width - SECTION_INSET}
        baseline={sheet.y + STATE_BASELINE}
        step={state.step}
        steps={state.steps}
        until={state.until}
      />
    ))}
  </>
);
