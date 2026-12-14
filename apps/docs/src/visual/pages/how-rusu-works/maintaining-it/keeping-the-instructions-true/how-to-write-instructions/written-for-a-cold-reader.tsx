import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { PopCheck, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { Mark } from '@/figure/flip';
import { HoldsCheck } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { StepDim } from '@/figure/step-dim';
import { OnStep, StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { TypedLine, typingMs } from '@/figure/typed-line';
import { Added } from '@/visual/pages/how-rusu-works/added';
import {
  REASON_DROP,
  RULE_GAP,
  RULE_HEIGHT,
  RuleRow,
  ruleBox,
  ruleText,
} from '@/visual/pages/how-rusu-works/maintaining-it/keeping-the-instructions-true/rule-row';
import type { Row } from '@/visual/pages/how-rusu-works/parts';

const LABEL =
  'Written for a cold reader. A subagent writes an instruction with its whole session behind it: the user said a real card got charged, and to use the test card. Into testing.md it writes that refunds are tested as discussed. It reads its own text cold, as the next agent will, without the session. As discussed then means nothing, and the line is marked. It rewrites the line to stand alone: refunds use the test card, because a real card gets charged. The reason names what breaks. A later agent, e41b, arrives knowing nothing, reads only testing.md, and can act on it.';

const SUMMARY = 'an instruction stands alone, because its reader knows only what the file says';

const STEPS: FigureStep[] = [
  { text: 'the writer holds the whole session behind it' },
  { text: 'it wrote the rule into testing.md' },
  { text: 'it read the rule cold, as the next agent will, and “as discussed” means nothing' },
  { text: 'it rewrote the rule to stand alone, with the reason that names what breaks' },
  { agent: 'e41b', text: 'arrived knowing nothing, read only testing.md, and can act on it' },
];

const SESSION_STEP = 1;
const WRITE_STEP = 2;
const COLD_STEP = 3;
const REWRITE_STEP = 4;
const READER_STEP = 5;

const WRITER = 'writer';
const READER = 'reader';
const AT_SESSION = 0;
const AT_FILE = 1;
const READING = 0;

const stopsOf = (stops: Record<number, number>): number[] => STEPS.map((_, index) => stops[index + 1] ?? ABSENT);

const WRITER_STOPS = stopsOf({
  [SESSION_STEP]: AT_SESSION,
  [WRITE_STEP]: AT_FILE,
  [COLD_STEP]: AT_FILE,
  [REWRITE_STEP]: AT_FILE,
  [READER_STEP]: AT_FILE,
});

const READER_STOPS = stopsOf({ [READER_STEP]: READING });

const SESSION_LINES = [{ text: 'the user: a real card got charged' }, { text: 'the user: use the test card' }];

const VAGUE_LEAD = 'refunds are tested ';
const VAGUE_TAIL = 'as discussed';
const VAGUE = `${VAGUE_LEAD}${VAGUE_TAIL}`;
const CLEAR = 'refunds use the test card';
const REASON = 'because a real card gets charged';

const FIRST_RULE = 60;
const NEW_RULE = FIRST_RULE + RULE_HEIGHT + RULE_GAP;
const FILE_HEIGHT = NEW_RULE + RULE_HEIGHT + REASON_DROP + 14;
const MARK_INSET = 17;
const MARK_DROP = 16;

const REWRITE_DELAY = 300;
const REASON_DELAY = REWRITE_DELAY + 980 + typingMs(CLEAR) + 200;
const FLAG_DELAY = 1100;

type Layout = {
  width: number;
  height: number;
  session: Row;
  file: Row;
  writer: Route;
  reader: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 300,
  session: { x: 14, y: 56, width: 300 },
  file: { x: 400, y: 40, width: 360 },
  writer: {
    from: { x: -40, y: 220 },
    legs: [
      { to: { x: 164, y: 188 }, via: { x: 60, y: 230 }, tag: 'right' },
      { to: { x: 378, y: 206 }, via: { x: 280, y: 240 }, tag: 'left' },
    ],
  },
  reader: {
    from: { x: 980, y: 300 },
    legs: [{ to: { x: 800, y: 160 }, via: { x: 900, y: 220 }, tag: 'right' }],
    exit: { x: 980, y: 30 },
    exitVia: { x: 880, y: 70 },
  },
  pools: [
    { at: { x: 170, y: 140 }, r: 180, colour: 'cyan' },
    { at: { x: 600, y: 150 }, r: 240, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 452,
  session: { x: 14, y: 16, width: 300 },
  file: { x: 14, y: 156, width: 332 },
  writer: {
    from: { x: -40, y: 130 },
    legs: [
      { to: { x: 336, y: 60 }, via: { x: 200, y: 130 }, tag: 'above' },
      { to: { x: 200, y: 128 }, via: { x: 300, y: 130 }, tag: 'right' },
    ],
  },
  reader: {
    from: { x: 420, y: 460 },
    legs: [{ to: { x: 300, y: 410 }, via: { x: 380, y: 450 }, tag: 'left' }],
    exit: { x: -40, y: 430 },
    exitVia: { x: 120, y: 460 },
  },
  pools: [
    { at: { x: 180, y: 70 }, r: 150, colour: 'cyan' },
    { at: { x: 180, y: 280 }, r: 200, colour: 'mint' },
  ],
};

const drawingOf = (layout: Layout) => {
  const file = { ...layout.file, height: FILE_HEIGHT };
  const rule = ruleBox(file, NEW_RULE, 2);
  const text = ruleText(rule);
  const reasonAt = { x: text.x, y: text.y + REASON_DROP };
  const mark = { x: rule.x + rule.width - MARK_INSET, y: rule.y + MARK_DROP };
  const clear = (
    <text x={text.x} y={text.y} className='fill-ink font-text text-[14px] font-medium'>
      {CLEAR}
    </text>
  );
  const reason = (
    <text x={reasonAt.x} y={reasonAt.y} className='fill-ink/60 font-text text-[14px] font-medium'>
      {REASON}
    </text>
  );
  const vague = (
    <text x={text.x} y={text.y} className='fill-ink font-text text-[14px] font-medium'>
      {VAGUE_LEAD}
      <tspan className='fill-coral font-semibold'>{VAGUE_TAIL}</tspan>
    </text>
  );

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <StepDim from={COLD_STEP}>
        <Sheet
          {...layout.session}
          owner='agent'
          caps='the session'
          lines={SESSION_LINES}
          delay={100}
          steps={[SESSION_STEP]}
        />
      </StepDim>
      <Part steps={[SESSION_STEP]}>
        <Sheet {...file} name='testing.md' owner='project' delay={250}>
          <RuleRow box={ruleBox(file, FIRST_RULE)} owner='project' text='payments use the sandbox' />
        </Sheet>
      </Part>
      <Part steps={[WRITE_STEP]}>
        <Added step={WRITE_STEP} box={rule} corner={11}>
          <RuleRow box={rule} owner='project'>
            <StepGate at={[WRITE_STEP]}>
              <TypedLine {...text} text={VAGUE} look='text' delay={400} />
            </StepGate>
            <StepGate at={[COLD_STEP]}>{vague}</StepGate>
            <OnStep at={[COLD_STEP]}>
              <g
                data-act=''
                className='origin-center [transform-box:fill-box]'
                style={{ animation: `figure-pop 600ms var(--ease-spring) ${FLAG_DELAY}ms both` }}
              >
                <Mark {...mark} kind='stale' />
              </g>
            </OnStep>
            <OnStep at={[REWRITE_STEP]}>
              <Rewrite {...text} before={VAGUE} after={CLEAR} look='text' delay={REWRITE_DELAY} />
              <TypedLine {...reasonAt} text={REASON} look='text' delay={REASON_DELAY} className='fill-ink/60' />
            </OnStep>
            <StepGate from={READER_STEP}>
              {clear}
              {reason}
              <OnArrival actor={READER} stop={READING} still={<HoldsCheck {...mark} />}>
                <PopCheck {...mark} delay={900} />
              </OnArrival>
            </StepGate>
          </RuleRow>
        </Added>
      </Part>
      <OnStep at={[COLD_STEP]}>
        <ReadSweep {...file} corner={20} />
      </OnStep>
      <OnArrival actor={READER} stop={READING}>
        <ReadSweep {...file} corner={20} />
      </OnArrival>
      <Actor
        id={WRITER}
        route={layout.writer}
        stepStops={WRITER_STOPS}
        rest='stay'
        restStop={AT_FILE}
        names={['8c21']}
        size='subagent'
      />
      <Actor id={READER} route={layout.reader} stepStops={READER_STOPS} names={['e41b', '9b05', 'c2d7', '51fa']} />
    </>
  );
};

export const WrittenForAColdReader = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
