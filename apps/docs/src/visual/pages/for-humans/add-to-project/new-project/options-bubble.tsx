import { HoldsCheck } from '@/figure/drawings/holds-check';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, at } from '@/figure/look/motion';
import type { Box, Point } from '@/figure/look/point';
import { StepGate } from '@/figure/player/step-gate';

import { BUBBLE_BASELINE, BUBBLE_CORNER, UserBeside } from './bubbles';
import type { ChatEntry, ChatOption } from './chat-entry';
import { BUBBLE_PAD_X, LEADING, OPTIONS_HEAD, OPTION_HEIGHT, OPTION_INSET } from './chat-layout';

const SKIPPED_OPACITY = 0.45;

interface OptionRowProps extends Point {
  option: ChatOption;
  pickStep: number;
}

const OptionRow = ({ x, y, option, pickStep }: OptionRowProps) => {
  const mark = { x: x + 8, y };
  const name = (
    <FigureText x={x + OPTION_INSET} y={y + 5}>
      <tspan className='text-[14.5px] font-medium'>{option.name}</tspan>
    </FigureText>
  );
  const openMark = <circle cx={mark.x} cy={mark.y} r='7.5' fill='none' strokeWidth='1.5' className='stroke-ink/35' />;
  const offered = (
    <>
      {openMark}
      {name}
    </>
  );

  return (
    <StepGate from={pickStep} otherwise={offered}>
      {option.isPicked ? <HoldsCheck {...mark} /> : <g opacity={SKIPPED_OPACITY}>{openMark}</g>}
      <g opacity={option.isPicked ? 1 : SKIPPED_OPACITY}>{name}</g>
    </StepGate>
  );
};

interface OptionsBubbleProps {
  box: Box;
  entry: Extract<ChatEntry, { kind: 'options' }>;
  pickStep: number;
}

export const OptionsBubble = ({ box, entry, pickStep }: OptionsBubbleProps) => (
  <>
    <g className={APPEAR} style={at(150)}>
      <rect {...box} rx={BUBBLE_CORNER} strokeWidth='1.2' className='fill-coral/12 stroke-coral/45' />
      <FigureText x={box.x + BUBBLE_PAD_X} y={box.y + BUBBLE_BASELINE}>
        {entry.title}
      </FigureText>
      <FigureText x={box.x + BUBBLE_PAD_X} y={box.y + BUBBLE_BASELINE + LEADING} kind='note'>
        {entry.question}
      </FigureText>
      {entry.options.map((option, index) => (
        <OptionRow
          key={option.name}
          x={box.x + BUBBLE_PAD_X}
          y={box.y + OPTIONS_HEAD + (index + 0.5) * OPTION_HEIGHT}
          option={option}
          pickStep={pickStep}
        />
      ))}
    </g>
    <StepGate from={pickStep}>
      <UserBeside box={box} />
    </StepGate>
  </>
);
