import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { SoftShadow } from '@/figure/depth';
import { ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard } from '@/figure/file-card';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import type { Route } from '@/figure/route';
import { Sheet, type SheetLine } from '@/figure/sheet';
import { sheetHeight } from '@/figure/sheet-layout';
import type { FigureStep } from '@/figure/step-rail';
import { Travel } from '@/figure/travel';
import { TypedLine } from '@/figure/typed-line';

const LABEL =
  'Two sides of git in one project. PROJECT.md holds the choices about git that differ per project, each with this project’s value: base branch main, protected branches main, task branches named task/<name>, the agent opens a branch and merges it, the remote origin is pushed at the end of a session, no family of branches, and prettier as the staged-file rule. The git manuals of the engine, WORKFLOW.md, MERGE.md and FAMILY.md, name none of these. Agent a7f2 reads in PROJECT.md the base branch and who merges, then follows MERGE.md, and the values become the commands it runs: git switch main, then git merge task/retry.';

const SUMMARY = 'PROJECT.md holds the values; the manuals of the engine hold the steps and name no value';

const STEPS: FigureStep[] = [
  { text: 'PROJECT.md names the choices about git that differ per project' },
  { text: 'each choice holds the value of this project' },
  { text: 'the git manuals of the engine name none of them' },
  { agent: 'a7f2', text: 'read in PROJECT.md the base branch, and who merges' },
  { agent: 'a7f2', text: 'followed MERGE.md with those values: git merge into main' },
];

const STEP_STOPS = [-1, -1, -1, 0, 2];

const NAMES = ['a7f2', 'e41b', '9b05', '51fa'];

const CHOICES = [
  { name: 'base branch', value: 'main' },
  { name: 'protected branches', value: 'main' },
  { name: 'task branches', value: 'task/<name>' },
  { name: 'who opens a branch', value: 'the agent' },
  { name: 'who merges', value: 'the agent' },
  { name: 'remote and push', value: 'origin, session end' },
  { name: 'family of branches', value: 'no' },
  { name: 'staged-file rules', value: 'prettier' },
];

const READ_ROWS = [0, 4];

const MERGE_LINES: SheetLine[] = [
  { text: 'Merge with git merge', kind: 'rule' },
  { text: 'Stamp again at the end', kind: 'rule' },
];

const COMMANDS = ['git switch main', 'git merge task/retry'];

const ROW_HEIGHT = 34;

const TERMINAL_ROW = 28;

type Box = { x: number; y: number; width: number };

type Layout = {
  width: number;
  height: number;
  project: Box & { height: number };
  rows: { y: number; gap: number; nameX: number; valueX: number; isCompact: boolean };
  caps: Point;
  workflow: Point;
  family: Point;
  merge: Box;
  terminal: Box;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 470,
  project: { x: 20, y: 18, width: 540, height: 432 },
  rows: { y: 80, gap: 44, nameX: 54, valueX: 300, isCompact: false },
  caps: { x: 604, y: 42 },
  workflow: { x: 600, y: 60 },
  family: { x: 770, y: 60 },
  merge: { x: 600, y: 124, width: 320 },
  terminal: { x: 600, y: 330, width: 320 },
  route: {
    from: { x: 580, y: -40 },
    legs: [
      { to: { x: 580, y: 120 }, via: { x: 600, y: 40 }, tag: 'left' },
      { to: { x: 580, y: 236 }, via: { x: 590, y: 180 }, tag: 'left' },
      { to: { x: 580, y: 360 }, via: { x: 590, y: 300 }, tag: 'left' },
    ],
    exit: { x: 580, y: 510 },
    exitVia: { x: 590, y: 440 },
  },
  pools: [
    { at: { x: 290, y: 240 }, r: 300, colour: 'cyan' },
    { at: { x: 760, y: 220 }, r: 230, colour: 'blue' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 760,
  project: { x: 8, y: 8, width: 344, height: 388 },
  rows: { y: 66, gap: 40, nameX: 40, valueX: 190, isCompact: true },
  caps: { x: 16, y: 426 },
  workflow: { x: 8, y: 442 },
  family: { x: 166, y: 442 },
  merge: { x: 8, y: 500, width: 344 },
  terminal: { x: 8, y: 670, width: 344 },
  route: {
    from: { x: 400, y: 30 },
    legs: [
      { to: { x: 316, y: 34 }, via: { x: 360, y: 20 }, tag: 'left' },
      { to: { x: 322, y: 462 }, via: { x: 372, y: 250 }, tag: 'left' },
      { to: { x: 330, y: 652 }, via: { x: 372, y: 560 }, tag: 'left' },
    ],
    exit: { x: 400, y: 720 },
    exitVia: { x: 370, y: 700 },
  },
  pools: [
    { at: { x: 180, y: 220 }, r: 240, colour: 'cyan' },
    { at: { x: 180, y: 600 }, r: 200, colour: 'blue' },
  ],
};

interface ChoiceRowProps {
  layout: Layout;
  order: number;
}

const ChoiceRow = ({ layout, order }: ChoiceRowProps) => {
  const { project, rows } = layout;
  const choice = CHOICES[order];
  if (!choice) return null;
  const top = rows.y + order * rows.gap;

  return (
    <g>
      <rect
        x={project.x + 16}
        y={top}
        width={project.width - 32}
        height={ROW_HEIGHT}
        rx='10'
        className='fill-ink/[0.035] dark:fill-ink/[0.06]'
      />
      <rect x={rows.nameX - 12} y={top + 10} width='4' height={ROW_HEIGHT - 20} rx='2' className='fill-cyan' />
      <text
        x={rows.nameX}
        y={top + 22}
        className={cn('fill-ink font-text font-semibold', rows.isCompact ? 'text-[14px]' : 'text-[15px]')}
      >
        {choice.name}
      </text>
      <Part steps={[2]}>
        <TypedLine
          x={rows.valueX}
          y={top + 22}
          text={choice.value}
          size={rows.isCompact ? 12 : 13.5}
          delay={150 + order * 160}
          msPerKey={40}
          hasCaret={false}
          className='fill-[color-mix(in_oklab,var(--color-cyan)_45%,var(--color-ink))] font-semibold'
        />
      </Part>
    </g>
  );
};

interface TerminalProps {
  box: Box;
  isTyped: boolean;
}

const terminalHeight = TERMINAL_ROW * COMMANDS.length + 30;

const Terminal = ({ box, isTyped }: TerminalProps) => {
  const shadowId = useId();

  return (
    <g>
      <defs>
        <SoftShadow id={shadowId} lift={12} blur={14} />
      </defs>
      <rect
        x={box.x}
        y={box.y}
        width={box.width}
        height={terminalHeight}
        rx='18'
        filter={`url(#${shadowId})`}
        className='fill-night'
      />
      {COMMANDS.map((command, order) => {
        const baseline = box.y + 34 + order * TERMINAL_ROW;
        return (
          <g key={command}>
            <text x={box.x + 20} y={baseline} className='fill-cyan font-code text-[14px] font-medium'>
              $
            </text>
            {isTyped ? (
              <TypedLine x={box.x + 38} y={baseline} text={command} delay={900 + order * 900} className='fill-white' />
            ) : (
              <text x={box.x + 38} y={baseline} className='fill-white font-code text-[14px] font-medium'>
                {command}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
};

interface ValueChipProps {
  x: number;
  y: number;
  text: string;
}

const ValueChip = ({ x, y, text }: ValueChipProps) => (
  <g data-act='' style={{ animation: 'figure-gone 400ms ease-out 1500ms forwards' }}>
    <rect x={x - 6} y={y - 17} width={text.length * 8.4 + 12} height='24' rx='8' className='fill-cyan' />
    <text x={x} y={y} className='fill-night font-code text-[14px] font-semibold'>
      {text}
    </text>
  </g>
);

const drawingOf = (layout: Layout) => {
  const { project, rows, merge, terminal } = layout;
  const mergeHeight = sheetHeight({ ...merge }, MERGE_LINES);
  const base = { x: rows.valueX, y: rows.y + 22 };
  const firstLine = { x: terminal.x + 38 + 'git switch '.length * 8.4, y: terminal.y + 34 };

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} strength={0.7} />
      ))}
      <Sheet
        x={project.x}
        y={project.y}
        width={project.width}
        height={project.height}
        owner='project'
        name='PROJECT.md'
        hasGlow
        delay={100}
        steps={[1]}
      >
        {CHOICES.map((choice, order) => (
          <ChoiceRow key={choice.name} layout={layout} order={order} />
        ))}
      </Sheet>
      <Part steps={[3]}>
        <FigureText x={layout.caps.x} y={layout.caps.y} kind='caps' className='fill-ink/55' delay={100}>
          the engine names none
        </FigureText>
        <FileCard x={layout.workflow.x} y={layout.workflow.y} name='WORKFLOW.md' owner='engine' delay={200} />
        <FileCard x={layout.family.x} y={layout.family.y} name='FAMILY.md' owner='engine' delay={300} />
        <Sheet
          x={merge.x}
          y={merge.y}
          width={merge.width}
          owner='engine'
          name='MERGE.md'
          lines={MERGE_LINES}
          delay={400}
        />
      </Part>
      <Part steps={[5]}>
        <OnArrival actor='agent' stop={2} still={<Terminal box={terminal} isTyped={false} />}>
          <Terminal box={terminal} isTyped />
          <Travel from={base} to={firstLine} delay={100} ms={900}>
            <ValueChip x={firstLine.x} y={firstLine.y} text='main' />
          </Travel>
        </OnArrival>
      </Part>
      {READ_ROWS.map(row => (
        <OnArrival key={row} actor='agent' stop={0}>
          <ReadSweep
            x={project.x + 16}
            y={rows.y + row * rows.gap}
            width={project.width - 32}
            height={ROW_HEIGHT}
            corner={10}
            delay={row * 120}
          />
        </OnArrival>
      ))}
      <OnArrival actor='agent' stop={1}>
        <ReadSweep x={merge.x} y={merge.y} width={merge.width} height={mergeHeight} corner={20} />
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const ProjectDecides = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
