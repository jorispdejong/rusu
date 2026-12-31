import type { ReactNode } from 'react';

import { HoldsCheck } from '@/figure/drawings/holds-check';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { StepGate } from '@/figure/player/step-gate';

import { BUBBLE_CORNER, BUBBLE_TEXT_SIZE, OPTION_INSET, bubbleLineAt, optionAt } from './chat-bubble-layout';

const SKIPPED_OPACITY = 0.45;

export type ChatOption = { name: string; isPicked: boolean };

interface BubbleProps {
  box: Box;
  from: 'user' | 'agent';
  children: ReactNode;
}

export const Bubble = ({ box, from, children }: BubbleProps) => (
  <>
    {from === 'agent' && <rect {...box} rx={BUBBLE_CORNER} className='fill-surface' />}
    <rect
      {...box}
      rx={BUBBLE_CORNER}
      strokeWidth='1.2'
      className={from === 'user' ? 'fill-ink' : 'fill-coral/12 stroke-coral/45'}
    />
    {children}
  </>
);

interface BubbleLineProps extends Point {
  from: 'user' | 'agent';
  text: string;
}

export const BubbleLine = ({ x, y, from, text }: BubbleLineProps) => (
  <text
    x={x}
    y={y}
    className={from === 'user' ? 'fill-surface font-text font-medium' : 'fill-ink font-text font-medium'}
    style={{ fontSize: BUBBLE_TEXT_SIZE }}
  >
    {text}
  </text>
);

interface OptionRowProps extends Point {
  option: ChatOption;
  pickStep: number;
}

const OptionRow = ({ x, y, option, pickStep }: OptionRowProps) => {
  const mark = { x: x + 8, y };
  const name = <BubbleLine x={x + OPTION_INSET} y={y + 5} from='agent' text={option.name} />;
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
  title: string;
  question?: string;
  options: ChatOption[];
  pickStep: number;
}

export const OptionsBubble = ({ box, title, question, options, pickStep }: OptionsBubbleProps) => {
  const hasQuestion = question !== undefined;

  return (
    <Bubble box={box} from='agent'>
      <FigureText {...bubbleLineAt(box, 0)}>{title}</FigureText>
      {hasQuestion && (
        <FigureText {...bubbleLineAt(box, 1)} kind='note'>
          {question}
        </FigureText>
      )}
      {options.map((option, index) => (
        <OptionRow key={option.name} {...optionAt(box, index, hasQuestion)} option={option} pickStep={pickStep} />
      ))}
    </Bubble>
  );
};
