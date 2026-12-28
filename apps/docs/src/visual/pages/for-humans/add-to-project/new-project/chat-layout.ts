import type { Box, Point } from '@/figure/look/point';
import { monoWidth, textWidth } from '@/figure/look/text-width';
import { stepsFrom } from '@/figure/player/step-sequence';

import type { ChatEntry } from './chat-entry';

export type ChatLayout = { box: Box; gap: number; earlierRoom?: number };

const HEAD = 54;
const FOOT = 12;
const INSET = 18;
export const TEXT_SIZE = 14.5;
export const LEADING = 21;
export const BUBBLE_PAD_X = 14;
const BUBBLE_PAD_Y = 9;
const BUBBLE_SLACK = 8;
const WORK_HEIGHT = 26;
export const WORK_TEXT_INSET = 30;
const COMMAND_HEIGHT = 30;
export const COMMAND_SIZE = 13.5;
export const COMMAND_PAD = 10;
export const COMMAND_INSET = WORK_TEXT_INSET + 66;
export const USER_ROOM = 48;
const STAND_GAP = 20;
export const OPTIONS_HEAD = 56;
export const OPTION_HEIGHT = 27;
export const OPTION_INSET = 26;

const entryHeight = (entry: ChatEntry): number => {
  if (entry.kind === 'work') return WORK_HEIGHT;
  if (entry.kind === 'command') return COMMAND_HEIGHT;
  if (entry.kind === 'options') return OPTIONS_HEAD + entry.options.length * OPTION_HEIGHT + BUBBLE_PAD_Y;
  return entry.lines.length * LEADING + BUBBLE_PAD_Y * 2;
};

export const commandWidth = (name: string): number => Math.round(monoWidth(name, COMMAND_SIZE) + COMMAND_PAD * 2);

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

export const chatShifts = (layout: ChatLayout, entries: ChatEntry[], earlier: ChatEntry[]): number[] => {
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

export const earlierLayout = ({ box, gap, earlierRoom = 0 }: ChatLayout, earlier: ChatEntry[]): ChatLayout => ({
  box: { ...box, y: box.y + earlierRoom - heightOf(earlier, gap) },
  gap,
});
