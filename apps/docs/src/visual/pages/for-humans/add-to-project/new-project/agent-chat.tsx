import { useId } from 'react';

import { Place } from '@/figure/drawings/place';
import { FADE, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import { AgentBubble, UserBubble } from './bubbles';
import type { ChatEntry } from './chat-entry';
import { type ChatLayout, chatEntryBox, chatShifts, earlierLayout } from './chat-layout';
import { OptionsBubble } from './options-bubble';
import { Scrolled } from './scrolled';
import { CommandLine, WorkLine } from './work-lines';

const CHAT_NAME = 'chat with your agent';
const FADE_TOP = 42;
const FADE_HEIGHT = 13;

interface EntryProps {
  entry: ChatEntry;
  box: Box;
  isEarlier?: boolean;
}

const Entry = ({ entry, box, isEarlier = false }: EntryProps) => {
  const step = isEarlier ? 0 : entry.step;
  if (entry.kind === 'user') return <UserBubble box={box} lines={entry.lines} isSent={isEarlier} />;
  if (entry.kind === 'agent') return <AgentBubble box={box} lines={entry.lines} />;
  if (entry.kind === 'options') {
    return <OptionsBubble box={box} entry={entry} pickStep={isEarlier ? 0 : entry.pickStep} />;
  }
  if (entry.kind === 'work') return <WorkLine box={box} text={entry.text} step={step} />;
  return <CommandLine box={box} verb={entry.verb} name={entry.name} step={step} />;
};

interface AgentChatProps {
  layout: ChatLayout;
  entries: ChatEntry[];
  earlier?: ChatEntry[];
}

export const AgentChat = ({ layout, entries, earlier = [] }: AgentChatProps) => {
  const maskId = useId();
  const fadeId = useId();
  const { box } = layout;
  const top = box.y + FADE_TOP;
  const past = earlierLayout(layout, earlier);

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
        <Scrolled shifts={chatShifts(layout, entries, earlier)}>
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
