import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { CommandChip } from '@/figure/command-chip';
import { Flash, Ping } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { Mark } from '@/figure/flip';
import { APPEAR, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { ABSENT, type Route } from '@/figure/route';
import { OnStep } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { type Box, markOf } from '@/visual/pages/how-rusu-works/parts';

import {
  COMMITS,
  type CodeFile,
  Entries,
  Ground,
  History,
  type Layout,
  Lines,
  NewChip,
  PLAN_NAMES,
  StampChip,
  StampLine,
  TALL_BASE,
  TO_CARD_CODE,
  TO_CARD_PLAN,
  WIDE_BASE,
  codeBox,
  planBox,
  stampBox,
} from './scene';

const LABEL =
  'Bound through coverage. The project holds payments with the code files refunds.ts and rules.ts, and the plan folders hold refunds.md, which describes them, with the history of commits under both. coverage.json pops into the plan folder payments, beside refunds.md. It ties the plan refunds.md to its code files, refunds.ts and rules.ts. Each file carries a stamp, the commit a0ac at which plan and file last agreed, and a line runs from each stamp to that commit on the history, so the binding is held in git. Only a plan file is bound to code: the README of payments covers none. Agent a7f2 writes coverage.json with the command rusu coverage add, never by hand.';

const SUMMARY = 'coverage.json binds a plan to its code files, each stamped with a commit in the history';

const STEPS: FigureStep[] = [
  { text: 'the project, its plans, and the history of commits under them' },
  { text: 'coverage.json pops into payments, beside refunds.md' },
  { text: 'it ties refunds.md to its code files: refunds.ts and rules.ts' },
  { text: 'each with a stamp: the commit in the history where plan and file last agreed' },
  { text: 'only a plan file is bound to code, and a README covers none' },
  { agent: 'a7f2', text: 'writes it with a command, never by hand' },
];

const PROJECT_STEP = 1;
const FILE_STEP = 2;
const TIE_STEP = 3;
const STAMP_STEP = 4;
const README_STEP = 5;
const COMMAND_STEP = 6;

const WRITER = 'writer';
const COMMAND_STOP = 0;
const WRITER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, COMMAND_STOP];

const STAMPED = 1;
const COVERED: CodeFile[] = ['refunds', 'rules'];
const COMMAND = 'rusu coverage add';

type Figure2 = Layout & { writer: Route };

const WIDE: Figure2 = {
  ...WIDE_BASE,
  writer: {
    from: { x: 600, y: -40 },
    legs: [{ to: { x: 672, y: 56 }, tag: 'left' }],
    exit: { x: 980, y: 20 },
  },
};

const TALL: Figure2 = {
  ...TALL_BASE,
  writer: {
    from: { x: 400, y: 264 },
    legs: [{ to: { x: 300, y: 264 }, tag: 'left' }],
    exit: { x: 400, y: 300 },
  },
};

const centre = (box: Box): Point => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

interface TieProps {
  box: Box;
  delay: number;
}

const Tie = ({ box, delay }: TieProps) => {
  const middle = centre(box);
  return <Ping x={middle.x} y={middle.y} r={box.width / 2 + 8} colour='holds' delay={delay} />;
};

const drawingOf = (layout: Figure2) => {
  const coverage = planBox(layout, 'coverage');

  return (
    <>
      <Ground layout={layout} steps={[PROJECT_STEP]} />
      <History
        layout={layout}
        steps={[PROJECT_STEP]}
        commits={[
          { index: 0, kinds: [{ from: PROJECT_STEP, kind: 'work' }] },
          {
            index: STAMPED,
            kinds: [
              { from: PROJECT_STEP, kind: 'work' },
              { from: STAMP_STEP, kind: 'stamp' },
            ],
          },
        ]}
      />
      <Lines layout={layout} steps={[PROJECT_STEP]} code={{ before: TO_CARD_CODE }} plan={{ before: TO_CARD_PLAN }} />
      <NewChip at={layout.planChips.coverage} name={PLAN_NAMES.coverage} step={FILE_STEP} />
      <Entries
        layout={layout}
        isStampShown={false}
        entries={COVERED.map(file => ({ file, stamp: COMMITS[STAMPED], steps: [TIE_STEP] }))}
      />
      <OnStep at={[TIE_STEP]}>
        <Tie box={planBox(layout, 'refunds')} delay={200} />
        {COVERED.map((file, order) => (
          <Tie key={file} box={codeBox(layout, file)} delay={500 + order * 200} />
        ))}
      </OnStep>
      <Part steps={[STAMP_STEP]}>
        {COVERED.map((file, order) => (
          <g key={file} className={APPEAR} style={at(200 + order * 150)}>
            <StampChip box={stampBox(layout, file)} stamp={COMMITS[STAMPED]} />
          </g>
        ))}
        {COVERED.map((file, order) => (
          <StampLine key={file} layout={layout} file={file} commit={STAMPED} delay={700 + order * 200} />
        ))}
      </Part>
      <Part steps={[README_STEP]}>
        <g className={APPEAR} style={at(200)}>
          <Mark {...markOf(planBox(layout, 'readme'))} kind='open' />
        </g>
        <g className={APPEAR} style={at(500)}>
          <Mark {...markOf(planBox(layout, 'refunds'))} kind='holds' />
        </g>
      </Part>
      <CommandChip {...layout.command} command={COMMAND} delay={200} steps={[COMMAND_STEP]} />
      <OnArrival actor={WRITER} stop={COMMAND_STOP}>
        <Flash {...coverage} corner={9} />
      </OnArrival>
      <Actor id={WRITER} route={layout.writer} stepStops={WRITER_STOPS} names={['a7f2', '3c9e', 'e41b']} />
    </>
  );
};

export const Coverage = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
