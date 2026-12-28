import { TypedLine, typingMs } from '@/figure/acts/typed-line';
import { User } from '@/figure/drawings/user';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, at } from '@/figure/look/motion';
import type { Box, Point } from '@/figure/look/point';

import { BUBBLE_PAD_X, LEADING, TEXT_SIZE, USER_ROOM } from './chat-layout';

export const BUBBLE_BASELINE = 24;
export const BUBBLE_CORNER = 16;
const TYPING_DELAY_MS = 500;
const USER_RADIUS = 20;

interface UserBesideProps {
  box: Box;
}

export const UserBeside = ({ box }: UserBesideProps) => (
  <User x={box.x + box.width + USER_ROOM / 2} y={box.y + box.height - USER_RADIUS} />
);

interface SentLineProps extends Point {
  text: string;
}

const SentLine = ({ x, y, text }: SentLineProps) => (
  <text x={x} y={y} className='fill-surface font-text font-medium' style={{ fontSize: TEXT_SIZE }}>
    {text}
  </text>
);

interface UserBubbleProps {
  box: Box;
  lines: string[];
  isSent: boolean;
}

export const UserBubble = ({ box, lines, isSent }: UserBubbleProps) => (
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
    <UserBeside box={box} />
  </>
);

interface AgentBubbleProps {
  box: Box;
  lines: string[];
}

export const AgentBubble = ({ box, lines }: AgentBubbleProps) => (
  <g className={APPEAR} style={at(150)}>
    <rect {...box} rx={BUBBLE_CORNER} strokeWidth='1.2' className='fill-coral/12 stroke-coral/45' />
    {lines.map((line, index) => (
      <FigureText key={line} x={box.x + BUBBLE_PAD_X} y={box.y + BUBBLE_BASELINE + index * LEADING}>
        <tspan className='text-[14.5px] font-medium'>{line}</tspan>
      </FigureText>
    ))}
  </g>
);
