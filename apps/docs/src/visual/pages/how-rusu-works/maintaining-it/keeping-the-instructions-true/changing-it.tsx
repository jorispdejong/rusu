import { Actor } from '@/figure/actor';
import { ByLatestArrival, OnArrival } from '@/figure/arrivals';
import { PopCheck, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { Flow } from '@/figure/flow';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { sheetHeight } from '@/figure/sheet-layout';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { typingMs } from '@/figure/typed-line';
import { User } from '@/figure/user';
import { Added } from '@/visual/pages/how-rusu-works/added';
import type { Box, Row } from '@/visual/pages/how-rusu-works/parts';

import { RULE_GAP, RULE_HEIGHT, RuleRow, ruleBox, ruleText } from './rule-row';

const LABEL =
  'Changing it. PROJECT.md leads an agent that tests to testing.md, which says that a refund is tested by hand. The user says that refunds are tested with the test card, and that holds beyond this session. A subagent of self-maintenance first reads the file that sends an agent to testing.md, then testing.md itself. It rewrites the old rule in place, so one rule remains: refunds use the test card. Then the user says no to a refund limit, for now. A rule that refunds have no limit would last, while the user meant it for now. So the subagent writes nothing. Subagent after subagent reads, rewrites in place, and leaves unwritten what was meant for now.';

const SUMMARY = 'a change rewrites the old rule in place, and what is meant for now is not written down';

const STEPS: FigureStep[] = [
  { text: 'PROJECT.md leads an agent that tests to testing.md' },
  { text: 'the user said something that holds beyond this session' },
  { text: 'the subagent read the file that sends an agent to testing.md' },
  { text: 'it read testing.md, and rewrote the old rule in place, so one rule remains' },
  { text: 'the user said no for now, so the subagent wrote nothing' },
];

const FILES_STEP = 1;
const SAID_STEP = 2;
const READ_STEP = 3;
const REWRITE_STEP = 4;
const FOR_NOW_STEP = 5;

const KEEPER = 'keeper';
const AT_PROJECT = 0;
const AT_TESTING = 1;
const AT_DRAFT = 2;

const stopsOf = (stops: Record<number, number>): number[] => STEPS.map((_, index) => stops[index + 1] ?? ABSENT);

const KEEPER_STOPS = stopsOf({ [READ_STEP]: AT_PROJECT, [REWRITE_STEP]: AT_TESTING, [FOR_NOW_STEP]: AT_DRAFT });

const LASTS = '“refunds are tested with the test card”';
const FOR_NOW = '“no refund limit, for now”';
const BEFORE = 'a refund is tested by hand';
const AFTER = 'refunds use the test card';
const DRAFT = 'refunds have no limit';
const DRAFT_CHAR = 6.3;

const PROJECT_LINES = [
  { text: 'read testing.md to test', kind: 'link' as const },
  { text: 'work goes on main', kind: 'rule' as const },
];

const NOTE_HEIGHT = 66;
const QUOTE_AT = { x: 30, y: 46 };
const FIRST_RULE = 60;
const SECOND_RULE = FIRST_RULE + RULE_HEIGHT + RULE_GAP;
const TESTING_HEIGHT = SECOND_RULE + RULE_HEIGHT + 14;
const CHECK_INSET = 17;
const CHECK_DROP = 16;

const REWRITE_DELAY = 400;
const CHECK_DELAY = REWRITE_DELAY + 980 + typingMs(AFTER);

type Layout = {
  width: number;
  height: number;
  user: Point;
  said: Row;
  project: Row;
  testing: Row;
  draft: Box;
  link: { from: Point; to: Point; via: Point };
  keeper: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 340,
  user: { x: 40, y: 54 },
  said: { x: 74, y: 22, width: 330 },
  project: { x: 40, y: 130, width: 300 },
  testing: { x: 560, y: 100, width: 340 },
  draft: { x: 576, y: 278, width: 308, height: RULE_HEIGHT },
  link: { from: { x: 324, y: 209 }, to: { x: 560, y: 180 }, via: { x: 450, y: 210 } },
  keeper: {
    from: { x: 470, y: 400 },
    legs: [
      { to: { x: 362, y: 262 }, via: { x: 420, y: 330 }, tag: 'right' },
      { to: { x: 538, y: 236 }, via: { x: 450, y: 270 }, tag: 'left' },
      { to: { x: 538, y: 298 }, tag: 'left' },
    ],
    exit: { x: 470, y: 400 },
    exitVia: { x: 500, y: 360 },
  },
  pools: [
    { at: { x: 190, y: 220 }, r: 200, colour: 'cyan' },
    { at: { x: 730, y: 200 }, r: 240, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 578,
  user: { x: 30, y: 50 },
  said: { x: 60, y: 18, width: 294 },
  project: { x: 14, y: 110, width: 300 },
  testing: { x: 14, y: 330, width: 300 },
  draft: { x: 30, y: 512, width: 268, height: RULE_HEIGHT },
  link: { from: { x: 164, y: 270 }, to: { x: 164, y: 330 }, via: { x: 164, y: 300 } },
  keeper: {
    from: { x: 420, y: 240 },
    legs: [
      { to: { x: 337, y: 230 }, tag: 'above' },
      { to: { x: 337, y: 404 }, via: { x: 356, y: 320 }, tag: 'above' },
      { to: { x: 337, y: 532 }, tag: 'above' },
    ],
    exit: { x: 420, y: 600 },
    exitVia: { x: 380, y: 590 },
  },
  pools: [
    { at: { x: 180, y: 200 }, r: 190, colour: 'cyan' },
    { at: { x: 180, y: 440 }, r: 190, colour: 'mint' },
  ],
};

interface QuoteProps {
  at: Point;
  text: string;
}

const Quote = ({ at, text }: QuoteProps) => (
  <text x={at.x} y={at.y} className='fill-ink font-text text-[15px] font-medium italic'>
    {text}
  </text>
);

interface DraftProps {
  box: Box;
}

const Draft = ({ box }: DraftProps) => {
  const at = ruleText(box);
  const reach = DRAFT.length * DRAFT_CHAR;

  return (
    <g data-act='' style={{ animation: 'figure-gone 600ms ease-out 2600ms both' }}>
      <g
        data-act=''
        className='origin-center [transform-box:fill-box]'
        style={{ animation: 'figure-pop 700ms var(--ease-spring) 700ms both' }}
      >
        <RuleRow box={box} owner='project' text={DRAFT} isDraft />
        <line
          x1={at.x - 2}
          x2={at.x + reach + 2}
          y1={at.y - 4.5}
          y2={at.y - 4.5}
          pathLength={1}
          strokeDasharray={1}
          strokeWidth='1.6'
          data-act=''
          className='stroke-coral'
          style={{ animation: 'figure-draw 420ms var(--ease-settle) 1700ms both' }}
        />
      </g>
    </g>
  );
};

const drawingOf = (layout: Layout) => {
  const saidBox = { ...layout.said, height: NOTE_HEIGHT };
  const quoteAt = { x: saidBox.x + QUOTE_AT.x, y: saidBox.y + QUOTE_AT.y };
  const project = { ...layout.project, height: sheetHeight(layout.project, PROJECT_LINES) };
  const testing = { ...layout.testing, height: TESTING_HEIGHT };
  const changed = ruleBox(testing, FIRST_RULE);
  const changedText = ruleText(changed);
  const check = { x: changed.x + changed.width - CHECK_INSET, y: changed.y + CHECK_DROP };

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Part steps={[FILES_STEP]}>
        <Sheet {...project} name='PROJECT.md' owner='project' lines={PROJECT_LINES} delay={100} />
        <Sheet {...testing} name='testing.md' owner='project' delay={250}>
          <RuleRow box={ruleBox(testing, SECOND_RULE)} owner='project' text='payments use the sandbox' />
        </Sheet>
        <Flow {...layout.link} owner='project' delay={700} />
      </Part>
      <StepGate
        from={REWRITE_STEP}
        otherwise={
          <Part steps={[FILES_STEP]}>
            <RuleRow box={changed} owner='project' text={BEFORE} />
          </Part>
        }
      >
        <RuleRow box={changed} owner='project'>
          <OnArrival
            actor={KEEPER}
            stop={AT_TESTING}
            still={
              <text x={changedText.x} y={changedText.y} className='fill-ink font-text text-[14px] font-medium'>
                {AFTER}
              </text>
            }
          >
            <Rewrite {...changedText} before={BEFORE} after={AFTER} look='text' delay={REWRITE_DELAY} />
            <PopCheck {...check} delay={CHECK_DELAY} />
          </OnArrival>
        </RuleRow>
      </StepGate>
      <Part steps={[SAID_STEP]}>
        <User {...layout.user} delay={100} />
        <Added step={SAID_STEP} box={saidBox} corner={20}>
          <Sheet {...saidBox} owner='user' caps='the user' delay={200}>
            <StepGate at={[SAID_STEP]}>
              <Quote at={quoteAt} text={LASTS} />
            </StepGate>
            <Part steps={[READ_STEP]}>
              <ByLatestArrival
                actor={KEEPER}
                items={[
                  <Quote key='read' at={quoteAt} text={LASTS} />,
                  <Quote key='rewrite' at={quoteAt} text={LASTS} />,
                  <Quote key='for-now' at={quoteAt} text={FOR_NOW} />,
                ]}
              />
            </Part>
            <g data-still=''>
              <Quote at={quoteAt} text={FOR_NOW} />
            </g>
          </Sheet>
        </Added>
      </Part>
      <OnArrival actor={KEEPER} stop={AT_PROJECT}>
        <ReadSweep {...project} corner={20} />
      </OnArrival>
      <OnArrival actor={KEEPER} stop={AT_TESTING}>
        <ReadSweep {...testing} corner={20} />
      </OnArrival>
      <OnArrival actor={KEEPER} stop={AT_DRAFT}>
        <Draft box={layout.draft} />
      </OnArrival>
      <Actor
        id={KEEPER}
        route={layout.keeper}
        stepStops={KEEPER_STOPS}
        names={['8c21', '4fa0', 'e7b3']}
        size='subagent'
      />
    </>
  );
};

export const ChangingIt = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
