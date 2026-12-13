import { Call } from '@/figure/call';
import { CommandChip } from '@/figure/command-chip';
import { ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import type { RowState } from '@/figure/folder-row';
import { APPEAR, FADE, at } from '@/figure/motion';
import { OUTSIDE_DASH } from '@/figure/owner';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { RestRepeat } from '@/figure/rest-loop';
import { Sheet } from '@/figure/sheet';
import type { FigureStep } from '@/figure/step-rail';
import { Travel } from '@/figure/travel';

const LABEL =
  'What the detector sees. One repository. Inside it, boundary.json draws the part the plans own. The detector is a program, rusu drift check, that scans the boundary and compares each covered file with its stamp. It flags three files: src/refund.ts changed after its stamp, src/coupon.ts was removed while a plan still covers it, and src/payout.ts is covered by no plan. A corner the boundary excludes, src/generated, and the folders outside the boundary, dist and node_modules, are never looked at. The detector writes what it found to DRIFT.md: one block for the plan orders/refunds.md with the changed and the removed file, then an Uncovered block with src/payout.ts.';

const SUMMARY = 'a program scans the boundary, and writes what it finds to DRIFT.md';

const STEPS: FigureStep[] = [
  { text: 'boundary.json draws the part of the repository the plans own' },
  { text: 'the detector found src/refund.ts changed after its stamp' },
  { text: 'it found src/coupon.ts removed, while a plan still covers it' },
  { text: 'it found src/payout.ts in the boundary, and no plan covers it' },
  { text: 'an excluded corner, and all outside, is never looked at' },
  { text: 'it wrote DRIFT.md: a block per plan, then the uncovered files' },
];

const WRITTEN_AT = 6;

type Inside = { name: string; state: RowState; flag?: { text: string; step: number; line: number } };

const INSIDE: Inside[] = [
  { name: 'src/cart.ts', state: 'holds' },
  { name: 'src/rules.ts', state: 'holds' },
  { name: 'src/refund.ts', state: 'standing', flag: { text: 'changed', step: 2, line: 1 } },
  { name: 'src/coupon.ts', state: 'struck', flag: { text: 'removed', step: 3, line: 2 } },
  { name: 'src/payout.ts', state: 'standing', flag: { text: 'uncovered', step: 4, line: 4 } },
];

type ReportLine = { text: string; kind: 'heading' | 'finding'; flag?: string };

const REPORT: ReportLine[] = [
  { text: '## orders/refunds.md', kind: 'heading' },
  { text: 'src/refund.ts', kind: 'finding', flag: 'changed' },
  { text: 'src/coupon.ts', kind: 'finding', flag: 'removed' },
  { text: '## Uncovered', kind: 'heading' },
  { text: 'src/payout.ts', kind: 'finding' },
];

const OUTSIDE = ['dist/', 'node_modules/'];

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  repository: Box;
  boundary: Box;
  files: Point[];
  exclude: Box;
  excludeCard: Point;
  outside: Point[];
  outsideNote: { at: Point; anchor: 'start' | 'middle'; text: string };
  chip: Point | null;
  chipFlow: { from: Point; to: Point } | null;
  drift: Box;
  lineYs: number[];
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const CARD_HEIGHT = 44;
const CALL_GAP = 18;
const FLAG_GAP = 20;
const BULLET_INSET = 28;
const TEXT_INSET = 42;

const callOf = (file: Point, name: string): Point => ({
  x: file.x + fileWidth(name) + CALL_GAP,
  y: file.y + CARD_HEIGHT / 2,
});

const WIDE_FILES: Point[] = [
  { x: 66, y: 148 },
  { x: 66, y: 212 },
  { x: 300, y: 116 },
  { x: 300, y: 180 },
  { x: 300, y: 244 },
];

const WIDE_DRIFT: Box = { x: 616, y: 98, width: 290, height: 230 };

const WIDE: Layout = {
  width: 940,
  height: 466,
  repository: { x: 14, y: 10, width: 912, height: 446 },
  boundary: { x: 40, y: 80, width: 550, height: 356 },
  files: WIDE_FILES,
  exclude: { x: 66, y: 320, width: 300, height: 94 },
  excludeCard: { x: 84, y: 356 },
  outside: [
    { x: 616, y: 360 },
    { x: 722, y: 360 },
  ],
  outsideNote: { at: { x: 616, y: 432 }, anchor: 'start', text: 'outside the boundary, never seen' },
  chip: { x: 616, y: 26 },
  chipFlow: { from: { x: 700, y: 66 }, to: { x: 700, y: 98 } },
  drift: WIDE_DRIFT,
  lineYs: [80, 110, 138, 176, 204].map(offset => WIDE_DRIFT.y + offset),
  pools: [
    { at: { x: 320, y: 260 }, r: 320, colour: 'mint' },
    { at: { x: 760, y: 220 }, r: 220, colour: 'cyan' },
  ],
};

const TALL_FILES: Point[] = [0, 1, 2, 3, 4].map(row => ({ x: 34, y: 84 + row * 50 }));

const TALL_DRIFT: Box = { x: 22, y: 500, width: 316, height: 184 };

const TALL: Layout = {
  width: 360,
  height: 696,
  repository: { x: 6, y: 6, width: 348, height: 686 },
  boundary: { x: 20, y: 62, width: 320, height: 350 },
  files: TALL_FILES,
  exclude: { x: 34, y: 344, width: 292, height: 58 },
  excludeCard: { x: 140, y: 351 },
  outside: [
    { x: 22, y: 442 },
    { x: 124, y: 442 },
  ],
  outsideNote: { at: { x: 22, y: 434 }, anchor: 'start', text: '' },
  chip: null,
  chipFlow: null,
  drift: TALL_DRIFT,
  lineYs: [72, 96, 120, 150, 174].map(offset => TALL_DRIFT.y + offset),
  pools: [
    { at: { x: 180, y: 260 }, r: 280, colour: 'mint' },
    { at: { x: 180, y: 600 }, r: 200, colour: 'cyan' },
  ],
};

interface BoundaryProps {
  box: Box;
}

const Boundary = ({ box }: BoundaryProps) => (
  <Part steps={[1]}>
    <rect {...box} rx='22' strokeWidth='2' className={`fill-cyan/8 stroke-cyan/70 ${FADE}`} style={at(200)} />
    <rect
      x={box.x + 22}
      y={box.y - 15}
      width='150'
      height='30'
      rx='15'
      className={`fill-surface stroke-cyan/70 ${FADE}`}
      style={at(250)}
    />
    <FigureText x={box.x + 97} y={box.y + 5} kind='mono' anchor='middle' className='font-semibold' delay={250}>
      boundary.json
    </FigureText>
  </Part>
);

interface ExcludeProps {
  layout: Layout;
}

const Exclude = ({ layout }: ExcludeProps) => {
  const { exclude, excludeCard } = layout;
  const isInline = excludeCard.y < exclude.y + 20;

  return (
    <Part steps={[5]}>
      <rect
        {...exclude}
        rx='16'
        fill='none'
        strokeWidth='1.5'
        strokeDasharray={OUTSIDE_DASH}
        className={`stroke-ink/40 ${FADE}`}
        style={at(300)}
      />
      <FigureText
        x={exclude.x + 18}
        y={isInline ? exclude.y + 36 : exclude.y + 26}
        kind='caps'
        className='fill-ink/50'
        delay={300}
      >
        exclude
      </FigureText>
      <FileCard x={excludeCard.x} y={excludeCard.y} name='src/generated/' owner='outside' delay={400} />
    </Part>
  );
};

interface FlagProps {
  file: Point;
  item: Inside;
}

const Flag = ({ file, item }: FlagProps) => {
  if (!item.flag) return null;
  const call = callOf(file, item.name);

  return (
    <Part steps={[item.flag.step]}>
      <Call x={call.x} y={call.y} delay={600} />
      <FigureText x={call.x + FLAG_GAP} y={call.y + 5} className='fill-coral' delay={700}>
        {item.flag.text}
      </FigureText>
    </Part>
  );
};

interface ReportProps {
  layout: Layout;
}

const Report = ({ layout }: ReportProps) => {
  const { drift, lineYs } = layout;

  return (
    <Part steps={[WRITTEN_AT]}>
      <Sheet {...drift} name='DRIFT.md' owner='engine' hasGlow delay={100}>
        {REPORT.map((line, index) => {
          const y = lineYs[index] ?? drift.y;
          const delay = 1500 + index * 260;
          if (line.kind === 'heading')
            return (
              <text
                key={line.text}
                x={drift.x + 24}
                y={y}
                className={`fill-ink font-code text-[14px] font-semibold ${APPEAR}`}
                style={at(delay)}
              >
                {line.text}
              </text>
            );
          return (
            <text
              key={line.text}
              x={drift.x + TEXT_INSET}
              y={y}
              className={`fill-ink font-code text-[14px] font-medium ${APPEAR}`}
              style={at(delay)}
            >
              {line.flag && <tspan className='fill-coral'>{line.flag} </tspan>}
              {line.text}
            </text>
          );
        })}
      </Sheet>
    </Part>
  );
};

interface CarriedProps {
  layout: Layout;
}

const Carried = ({ layout }: CarriedProps) => (
  <Part steps={[WRITTEN_AT]}>
    <RestRepeat everyMs={9000}>
      {INSIDE.map((item, index) => {
        if (!item.flag) return null;
        const from = callOf(layout.files[index] ?? { x: 0, y: 0 }, item.name);
        const to = { x: layout.drift.x + BULLET_INSET, y: (layout.lineYs[item.flag.line] ?? 0) - 5 };
        return (
          <Travel key={item.name} from={from} to={to} delay={500 + item.flag.line * 260}>
            <circle cx={to.x} cy={to.y} r='5' className='fill-coral' />
          </Travel>
        );
      })}
    </RestRepeat>
  </Part>
);

const drawingOf = (layout: Layout) => (
  <>
    {layout.pools.map(pool => (
      <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
    ))}
    <Place {...layout.repository} name='repository' delay={100} />
    <Boundary box={layout.boundary} />
    {layout.chip && (
      <CommandChip x={layout.chip.x} y={layout.chip.y} command='rusu drift check' delay={300} steps={[2]} />
    )}
    <Part steps={[2]}>
      <ReadSweep {...layout.boundary} corner={22} periodMs={5600} delay={400} />
    </Part>
    {INSIDE.map((item, index) => {
      const file = layout.files[index] ?? { x: 0, y: 0 };
      return (
        <FileCard
          key={item.name}
          x={file.x}
          y={file.y}
          name={item.name}
          owner='project'
          state={item.state}
          delay={350 + index * 80}
          steps={[1]}
        />
      );
    })}
    {INSIDE.map((item, index) => (
      <Flag key={item.name} file={layout.files[index] ?? { x: 0, y: 0 }} item={item} />
    ))}
    <Exclude layout={layout} />
    <Part steps={[5]}>
      {OUTSIDE.map((name, order) => (
        <FileCard
          key={name}
          x={layout.outside[order]?.x ?? 0}
          y={layout.outside[order]?.y ?? 0}
          name={name}
          owner='outside'
          delay={500 + order * 100}
        />
      ))}
      {layout.outsideNote.text && (
        <FigureText
          x={layout.outsideNote.at.x}
          y={layout.outsideNote.at.y}
          kind='note'
          anchor={layout.outsideNote.anchor}
          delay={700}
        >
          {layout.outsideNote.text}
        </FigureText>
      )}
      {!layout.outsideNote.text && (
        <FigureText
          x={layout.outsideNote.at.x}
          y={layout.outsideNote.at.y}
          kind='caps'
          className='fill-ink/50'
          delay={700}
        >
          outside, never seen
        </FigureText>
      )}
    </Part>
    {layout.chipFlow && (
      <Part steps={[WRITTEN_AT]}>
        <Flow {...layout.chipFlow} owner='engine' delay={300} />
      </Part>
    )}
    <Report layout={layout} />
    <Carried layout={layout} />
  </>
);

export const Detector = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
