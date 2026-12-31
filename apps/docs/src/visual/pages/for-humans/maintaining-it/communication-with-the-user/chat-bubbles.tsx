import { Travel } from '@/figure/acts/travel';
import type { Box } from '@/figure/look/point';
import { Added } from '@/visual/pages/for-humans/added';
import { Bubble, BubbleLine, OptionsBubble } from '@/visual/pages/for-humans/chat-bubble';
import { BUBBLE_CORNER, bubbleLineAt, optionsHeight } from '@/visual/pages/for-humans/chat-bubble-layout';

import { NO_LIMIT, PER_REFUND } from './refund-question';
import { CROSSROAD, USER_AT } from './turn-scene';
import { ANSWER_STEP, ASK_STEP } from './user-is-there-story';

const OPTIONS = [
  { name: NO_LIMIT, isPicked: false },
  { name: PER_REFUND, isPicked: true },
];

const ASKED: Box = { x: 212, y: 208, width: 168, height: optionsHeight(OPTIONS.length, false) };
const ANSWERED: Box = { x: 230, y: 314, width: 150, height: 36 };
export const ANSWER_TEXT = bubbleLineAt(ANSWERED, 0);

export const AskedBubble = () => (
  <Added step={ASK_STEP} box={ASKED} corner={BUBBLE_CORNER}>
    <OptionsBubble box={ASKED} title={CROSSROAD} options={OPTIONS} pickStep={ANSWER_STEP} />
  </Added>
);

export const AnswerBubble = () => (
  <Travel from={USER_AT} to={ANSWERED} delay={300}>
    <Bubble box={ANSWERED} from='user'>
      <BubbleLine {...ANSWER_TEXT} from='user' text={PER_REFUND} />
    </Bubble>
  </Travel>
);
