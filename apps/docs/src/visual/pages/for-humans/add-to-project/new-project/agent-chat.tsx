import { TypedLine, typingMs } from '@/figure/acts/typed-line';
import { CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { HoldsCheck } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { User } from '@/figure/drawings/user';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { textWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import type { Box } from '@/visual/pages/for-humans/parts';

export type ChatEntry =
  | { kind: 'user'; lines: string[]; step: number }
  | { kind: 'agent'; lines: string[]; step: number }
  | { kind: 'work'; text: string; step: number }
  | { kind: 'command'; command: string; step: number };

export type ChatLayout = { box: Box; gap: number };

const CHAT_NAME = 'chat with your agent';
const HEAD = 54;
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
const COMMAND_HEIGHT = 40;
const USER_ROOM = 48;
const USER_RADIUS = 20;
const TYPING_DELAY_MS = 500;
const STAND_GAP = 20;

const entryHeight = (entry: ChatEntry): number => {
  if (entry.kind === 'work') return WORK_HEIGHT;
  if (entry.kind === 'command') return COMMAND_HEIGHT;
  return entry.lines.length * LEADING + BUBBLE_PAD_Y * 2;
};

const bubbleWidth = (lines: string[]): number =>
  Math.round(Math.max(...lines.map(line => textWidth(line, TEXT_SIZE))) + BUBBLE_PAD_X * 2 + BUBBLE_SLACK);

export const chatEntryBox = ({ box, gap }: ChatLayout, entries: ChatEntry[], index: number): Box => {
  const entry = entries[index]!;
  const above = entries.slice(0, index).reduce((height, earlier) => height + entryHeight(earlier) + gap, 0);
  const left = { x: box.x + INSET, y: box.y + HEAD + above };
  const height = entryHeight(entry);
  if (entry.kind === 'work') return { ...left, width: box.width - INSET * 2, height };
  if (entry.kind === 'command') return commandChipBox(left, entry.command);
  const width = bubbleWidth(entry.lines);
  if (entry.kind === 'agent') return { ...left, width, height };
  return { ...left, x: box.x + box.width - USER_ROOM - width, width, height };
};

export const besideEntry = (box: Box): Point => ({ x: box.x + box.width + STAND_GAP, y: box.y + box.height / 2 });

const UserBubble = ({ box, lines }: { box: Box; lines: string[] }) => (
  <>
    <rect {...box} rx={BUBBLE_CORNER} className='fill-ink' />
    {lines.map((line, index) => (
      <TypedLine
        key={line}
        x={box.x + BUBBLE_PAD_X}
        y={box.y + BUBBLE_BASELINE + index * LEADING}
        text={line}
        size={TEXT_SIZE}
        look='text'
        delay={TYPING_DELAY_MS + typingMs(lines.slice(0, index).join(''))}
        className='fill-surface'
      />
    ))}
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

const WorkLine = ({ box, text, step }: { box: Box; text: string; step: number }) => {
  const mark = { x: box.x + 10, y: box.y + box.height / 2 };

  return (
    <g className={APPEAR} style={at(150)}>
      <StepGate from={step + 1} otherwise={<WorkMark {...mark} />}>
        <HoldsCheck {...mark} />
      </StepGate>
      <FigureText x={box.x + WORK_TEXT_INSET} y={mark.y + 5}>
        {text}
      </FigureText>
    </g>
  );
};

const Entry = ({ entry, box }: { entry: ChatEntry; box: Box }) => {
  if (entry.kind === 'user') return <UserBubble box={box} lines={entry.lines} />;
  if (entry.kind === 'agent') return <AgentBubble box={box} lines={entry.lines} />;
  if (entry.kind === 'work') return <WorkLine box={box} text={entry.text} step={entry.step} />;
  return <CommandChip x={box.x} y={box.y} command={entry.command} delay={150} />;
};

interface AgentChatProps {
  layout: ChatLayout;
  entries: ChatEntry[];
}

export const AgentChat = ({ layout, entries }: AgentChatProps) => (
  <>
    <Place {...layout.box} name={CHAT_NAME} delay={100} steps={[1]} />
    {entries.map((entry, index) => (
      <Part key={index} steps={[entry.step]}>
        <Entry entry={entry} box={chatEntryBox(layout, entries, index)} />
      </Part>
    ))}
  </>
);
