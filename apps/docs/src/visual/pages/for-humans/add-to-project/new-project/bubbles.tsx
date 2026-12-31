import { TypedLine, typingMs } from '@/figure/acts/typed-line';
import { User } from '@/figure/drawings/user';
import { APPEAR, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { StepGate } from '@/figure/player/step-gate';
import { Bubble, BubbleLine, OptionsBubble } from '@/visual/pages/for-humans/chat-bubble';
import { BUBBLE_TEXT_SIZE, bubbleLineAt } from '@/visual/pages/for-humans/chat-bubble-layout';

import type { ChatEntry } from './chat-entry';
import { USER_ROOM } from './chat-layout';

const TYPING_DELAY_MS = 500;
const USER_RADIUS = 20;

interface UserBesideProps {
  box: Box;
}

const UserBeside = ({ box }: UserBesideProps) => (
  <User x={box.x + box.width + USER_ROOM / 2} y={box.y + box.height - USER_RADIUS} />
);

interface UserBubbleProps {
  box: Box;
  lines: string[];
  isSent: boolean;
}

export const UserBubble = ({ box, lines, isSent }: UserBubbleProps) => (
  <>
    <Bubble box={box} from='user'>
      {lines.map((line, index) => {
        const spot = bubbleLineAt(box, index);
        if (isSent) return <BubbleLine key={line} {...spot} from='user' text={line} />;
        return (
          <TypedLine
            key={line}
            {...spot}
            text={line}
            size={BUBBLE_TEXT_SIZE}
            look='text'
            delay={TYPING_DELAY_MS + typingMs(lines.slice(0, index).join(''))}
            className='fill-surface'
          />
        );
      })}
    </Bubble>
    <UserBeside box={box} />
  </>
);

interface AgentBubbleProps {
  box: Box;
  lines: string[];
}

export const AgentBubble = ({ box, lines }: AgentBubbleProps) => (
  <g className={APPEAR} style={at(150)}>
    <Bubble box={box} from='agent'>
      {lines.map((line, index) => (
        <BubbleLine key={line} {...bubbleLineAt(box, index)} from='agent' text={line} />
      ))}
    </Bubble>
  </g>
);

interface OfferedChoiceProps {
  box: Box;
  entry: Extract<ChatEntry, { kind: 'options' }>;
  pickStep: number;
}

export const OfferedChoice = ({ box, entry, pickStep }: OfferedChoiceProps) => (
  <>
    <g className={APPEAR} style={at(150)}>
      <OptionsBubble
        box={box}
        title={entry.title}
        question={entry.question}
        options={entry.options}
        pickStep={pickStep}
      />
    </g>
    <StepGate from={pickStep}>
      <UserBeside box={box} />
    </StepGate>
  </>
);
