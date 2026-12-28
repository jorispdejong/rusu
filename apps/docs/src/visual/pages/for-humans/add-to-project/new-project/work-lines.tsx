import { HoldsCheck } from '@/figure/drawings/holds-check';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, at } from '@/figure/look/motion';
import type { Box, Point } from '@/figure/look/point';
import { StepGate } from '@/figure/player/step-gate';

import { COMMAND_INSET, COMMAND_PAD, COMMAND_SIZE, WORK_TEXT_INSET, commandWidth } from './chat-layout';

const COMMAND_BASELINE = 20;

const WorkMark = ({ x, y }: Point) => (
  <>
    <circle
      cx={x}
      cy={y}
      r='8'
      fill='none'
      strokeWidth='1.5'
      data-alive=''
      className='origin-center animate-[figure-ping_2.4s_ease-out_infinite] stroke-coral [transform-box:fill-box]'
    />
    <circle cx={x} cy={y} r='5' className='fill-coral' />
  </>
);

interface WorkStateProps {
  box: Box;
  step: number;
}

const WorkState = ({ box, step }: WorkStateProps) => {
  const mark = { x: box.x + 10, y: box.y + box.height / 2 };

  return (
    <StepGate from={step + 1} otherwise={<WorkMark {...mark} />}>
      <HoldsCheck {...mark} />
    </StepGate>
  );
};

interface WorkLineProps extends WorkStateProps {
  text: string;
}

export const WorkLine = ({ box, text, step }: WorkLineProps) => (
  <g className={APPEAR} style={at(150)}>
    <WorkState box={box} step={step} />
    <FigureText x={box.x + WORK_TEXT_INSET} y={box.y + box.height / 2 + 5}>
      {text}
    </FigureText>
  </g>
);

interface CommandLineProps extends WorkStateProps {
  verb: string;
  name: string;
}

export const CommandLine = ({ box, verb, name, step }: CommandLineProps) => (
  <g className={APPEAR} style={at(150)}>
    <WorkState box={box} step={step} />
    <FigureText x={box.x + WORK_TEXT_INSET} y={box.y + COMMAND_BASELINE}>
      {verb}
    </FigureText>
    <rect
      x={box.x + COMMAND_INSET}
      y={box.y}
      width={commandWidth(name)}
      height={box.height}
      rx='9'
      strokeWidth='1.2'
      className='fill-coral/12 stroke-coral/45'
    />
    <text
      x={box.x + COMMAND_INSET + COMMAND_PAD}
      y={box.y + COMMAND_BASELINE}
      className='fill-ink font-code font-medium'
      style={{ fontSize: COMMAND_SIZE }}
    >
      {name}
    </text>
  </g>
);
