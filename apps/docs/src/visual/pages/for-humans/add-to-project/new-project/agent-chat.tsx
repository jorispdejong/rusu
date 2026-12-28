import { useId } from 'react';

import { TypedLine, typingMs } from '@/figure/acts/typed-line';
import { HoldsCheck } from '@/figure/drawings/holds-check';
import { Place } from '@/figure/drawings/place';
import { User } from '@/figure/drawings/user';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, FADE, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { monoWidth, textWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { stepsFrom } from '@/figure/player/step-sequence';
import type { Box } from '@/visual/pages/for-humans/parts';

import { Scrolled } from './scrolled';

type ChatOption = { name: string; isPicked: boolean };

export type ChatEntry =
  | { kind: 'user'; lines: string[]; step: number }
  | { kind: 'agent'; lines: string[]; step: number }
  | {
      kind: 'options';
      title: string;
      question: string;
      options: ChatOption[];
      step: number;
      pickStep: number;
    }
  | { kind: 'work'; text: string; step: number }
  | { kind: 'command'; verb: string; name: string; step: number };

export type ChatLayout = { box: Box; gap: number; earlierRoom?: number };

const CHAT_NAME = 'chat with your agent';
const HEAD = 54;
const FOOT = 12;
const INSET = 18;
const TEXT_SIZE = 14.5;
const LEADING = 21;
const BUBBLE_PAD_X = 14;
const BUBBLE_PAD_Y = 9;
const BUBBLE_BASELINE = 24;
const BUBBLE_CORNER = 16;
const BUBBLE_SLACK = 8;
const WORK_HEIGHT = 26;
const WORK_TEXT_INSET = 30;
const COMMAND_HEIGHT = 30;
const COMMAND_SIZE = 13.5;
const COMMAND_PAD = 10;
const COMMAND_BASELINE = 20;
const COMMAND_INSET = WORK_TEXT_INSET + 66;
const FADE_TOP = 42;
const FADE_HEIGHT = 13;
const USER_ROOM = 48;
const USER_RADIUS = 20;
const TYPING_DELAY_MS = 500;
const STAND_GAP = 20;
const OPTIONS_HEAD = 56;
const OPTION_HEIGHT = 27;
const OPTION_INSET = 26;
const SKIPPED_OPACITY = 0.45;

const entryHeight = (entry: ChatEntry): number => {
  if (entry.kind === 'work') return WORK_HEIGHT;
  if (entry.kind === 'command') return COMMAND_HEIGHT;
  if (entry.kind === 'options') return OPTIONS_HEAD + entry.options.length * OPTION_HEIGHT + BUBBLE_PAD_Y;
  return entry.lines.length * LEADING + BUBBLE_PAD_Y * 2;
};

const commandWidth = (name: string): number => Math.round(monoWidth(name, COMMAND_SIZE) + COMMAND_PAD * 2);

const bubbleWidth = (lines: string[]): number =>
  Math.round(Math.max(...lines.map(line => textWidth(line, TEXT_SIZE))) + BUBBLE_PAD_X * 2 + BUBBLE_SLACK);

const heightOf = (entries: ChatEntry[], gap: number): number =>
  entries.reduce((height, entry) => height + entryHeight(entry) + gap, 0);

export const chatEntryBox = ({ box, gap, earlierRoom = 0 }: ChatLayout, entries: ChatEntry[], index: number): Box => {
  const entry = entries[index]!;
  const left = { x: box.x + INSET, y: box.y + HEAD + earlierRoom + heightOf(entries.slice(0, index), gap) };
  const height = entryHeight(entry);
  if (entry.kind === 'work') return { ...left, width: box.width - INSET * 2, height };
  if (entry.kind === 'command') return { ...left, width: COMMAND_INSET + commandWidth(entry.name), height };
  if (entry.kind === 'options') {
    return { ...left, width: OPTION_INSET + bubbleWidth(entry.options.map(({ name }) => name)), height };
  }
  const width = bubbleWidth(entry.lines);
  if (entry.kind === 'agent') return { ...left, width, height };
  return { ...left, x: box.x + box.width - USER_ROOM - width, width, height };
};

export const besideEntry = (box: Box): Point => ({ x: box.x + box.width + STAND_GAP, y: box.y + box.height / 2 });

const SentLine = ({ x, y, text }: Point & { text: string }) => (
  <text x={x} y={y} className='fill-surface font-text font-medium' style={{ fontSize: TEXT_SIZE }}>
    {text}
  </text>
);

const UserBubble = ({ box, lines, isSent }: { box: Box; lines: string[]; isSent: boolean }) => (
  <>
    <rect {...box} rx={BUBBLE_CORNER} className='fill-ink' />
    {lines.map((line, index) => {
      const spot = { x: box.x + BUBBLE_PAD_X, y: box.y + BUBBLE_BASELINE + index * LEADING, text: line };
      if (isSent) return <SentLine key={line} {...spot} />;
      return (
        <TypedLine
          key={line}
          {...spot}
          size={TEXT_SIZE}
          look='text'
          delay={TYPING_DELAY_MS + typingMs(lines.slice(0, index).join(''))}
          className='fill-surface'
        />
      );
    })}
    <User x={box.x + box.width + USER_ROOM / 2} y={box.y + box.height - USER_RADIUS} />
  </>
);

const AgentBubble = ({ box, lines }: { box: Box; lines: string[] }) => (
  <g className={APPEAR} style={at(150)}>
    <rect {...box} rx={BUBBLE_CORNER} strokeWidth='1.2' className='fill-coral/12 stroke-coral/45' />
    {lines.map((line, index) => (
      <FigureText key={line} x={box.x + BUBBLE_PAD_X} y={box.y + BUBBLE_BASELINE + index * LEADING}>
        <tspan className='text-[14.5px] font-medium'>{line}</tspan>
      </FigureText>
    ))}
  </g>
);

const OptionRow = ({ x, y, option, pickStep }: Point & { option: ChatOption; pickStep: number }) => {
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

type OptionsEntry = Extract<ChatEntry, { kind: 'options' }>;

const OptionsBubble = ({ box, entry, pickStep }: { box: Box; entry: OptionsEntry; pickStep: number }) => (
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
      <User x={box.x + box.width + USER_ROOM / 2} y={box.y + box.height - USER_RADIUS} />
    </StepGate>
  </>
);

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

const WorkState = ({ box, step }: { box: Box; step: number }) => {
  const mark = { x: box.x + 10, y: box.y + box.height / 2 };

  return (
    <StepGate from={step + 1} otherwise={<WorkMark {...mark} />}>
      <HoldsCheck {...mark} />
    </StepGate>
  );
};

const WorkLine = ({ box, text, step }: { box: Box; text: string; step: number }) => (
  <g className={APPEAR} style={at(150)}>
    <WorkState box={box} step={step} />
    <FigureText x={box.x + WORK_TEXT_INSET} y={box.y + box.height / 2 + 5}>
      {text}
    </FigureText>
  </g>
);

const CommandLine = ({ box, verb, name, step }: { box: Box; verb: string; name: string; step: number }) => (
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

const Entry = ({ entry, box, isEarlier = false }: { entry: ChatEntry; box: Box; isEarlier?: boolean }) => {
  const step = isEarlier ? 0 : entry.step;
  if (entry.kind === 'user') return <UserBubble box={box} lines={entry.lines} isSent={isEarlier} />;
  if (entry.kind === 'agent') return <AgentBubble box={box} lines={entry.lines} />;
  if (entry.kind === 'options') {
    return <OptionsBubble box={box} entry={entry} pickStep={isEarlier ? 0 : entry.pickStep} />;
  }
  if (entry.kind === 'work') return <WorkLine box={box} text={entry.text} step={step} />;
  return <CommandLine box={box} verb={entry.verb} name={entry.name} step={step} />;
};

const shiftsOf = (layout: ChatLayout, entries: ChatEntry[], earlier: ChatEntry[]): number[] => {
  const { box, gap, earlierRoom = 0 } = layout;
  const opened = Math.min(heightOf(earlier, gap), box.height - HEAD) - earlierRoom;
  const bottoms = entries.map((entry, index) => {
    const { y, height } = chatEntryBox(layout, entries, index);
    return { step: entry.step, bottom: y + height };
  });

  return stepsFrom(1, entries.at(-1)?.step ?? 1).map(step => {
    const lowest = Math.max(0, ...bottoms.filter(entry => entry.step <= step).map(({ bottom }) => bottom));
    if (lowest === 0) return opened;
    return Math.min(0, box.y + box.height - FOOT - lowest);
  });
};

interface AgentChatProps {
  layout: ChatLayout;
  entries: ChatEntry[];
  earlier?: ChatEntry[];
}

export const AgentChat = ({ layout, entries, earlier = [] }: AgentChatProps) => {
  const maskId = useId();
  const fadeId = useId();
  const { box, gap, earlierRoom = 0 } = layout;
  const top = box.y + FADE_TOP;
  const past = { box: { ...box, y: box.y + earlierRoom - heightOf(earlier, gap) }, gap };

  return (
    <>
      <Place {...box} name={CHAT_NAME} delay={100} steps={[1]} />
      <defs>
        <linearGradient id={fadeId} gradientUnits='userSpaceOnUse' x1='0' x2='0' y1={top} y2={top + FADE_HEIGHT}>
          <stop offset='0' stopColor='white' stopOpacity='0' />
          <stop offset='1' stopColor='white' />
        </linearGradient>
        <mask id={maskId} maskUnits='userSpaceOnUse' x={box.x} y={top} width={box.width} height={box.height - FADE_TOP}>
          <rect x={box.x} y={top} width={box.width} height={box.height - FADE_TOP} fill={`url(#${fadeId})`} />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <Scrolled shifts={shiftsOf(layout, entries, earlier)}>
          <Part steps={[1]}>
            <g className={FADE} style={at(100)}>
              {earlier.map((entry, index) => (
                <Entry key={index} entry={entry} box={chatEntryBox(past, earlier, index)} isEarlier />
              ))}
            </g>
          </Part>
          {entries.map((entry, index) => (
            <Part key={index} steps={[entry.step]}>
              <Entry entry={entry} box={chatEntryBox(layout, entries, index)} />
            </Part>
          ))}
        </Scrolled>
      </g>
    </>
  );
};
