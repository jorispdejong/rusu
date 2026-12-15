import { OnArrival } from '@/figure/agent/arrivals';
import { Flash } from '@/figure/drawings/effects';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { StoryStop } from '@/figure/together/figure-story';
import { Added } from '@/visual/pages/how-rusu-works/added';
import type { Box } from '@/visual/pages/how-rusu-works/parts';
import {
  CodeGroup,
  type Columns,
  Link,
  type TreeRow,
  capsuleOfRow,
  chipOfRow,
} from '@/visual/pages/how-rusu-works/what-a-project-holds/plan-folders/project-picture';
import { WorkChip } from '@/visual/pages/how-rusu-works/work-group';

import { AGENT, Branch, type Canvas, NextAgents, STORY, SessionAgent, Stage, besideLeg } from './scene';

const NAME = 'The work, and the tree reshaped';

const LABEL =
  'The work, and the tree reshaped. Plans stand at the left and code at the right. Agent a7f2 writes the code of the ledger, and with it the plan ledger.md, joined by a line. The code grows two parts, store and view. So the plan takes the same shape: ledger.md becomes the folder ledger/ with store.md and view.md, each joined to its part of the code.';

const SUMMARY = 'code and plan are worked together, and the plan takes the shape of the code';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'writes the code of the ledger' },
  { agent: 'a7f2', text: 'and its plan with it' },
  { agent: 'a7f2', text: 'the code grows two parts, store and view' },
  { agent: 'a7f2', text: 'so the plan becomes a folder, with a plan for each part' },
];

const PLAN_STEP = 2;
const GROWN_STEP = 3;
const SPLIT_STEP = 4;

const CAPSULE_CORNER = 15;
const CHIP_CORNER = 9;
const GROUP_PAD = 14;

type Layout = { canvas: Canvas; columns: Columns; top: number; row: number; codeInset: number; groupWidth: number };

const WIDE: Layout = {
  canvas: { width: 680, height: 320 },
  columns: { treeX: 90, indent: 34, chipX: 410 },
  top: 96,
  row: 62,
  codeInset: 22,
  groupWidth: 190,
};

const TALL: Layout = {
  canvas: { width: 360, height: 340 },
  columns: { treeX: 16, indent: 18, chipX: 204 },
  top: 100,
  row: 66,
  codeInset: 12,
  groupWidth: 142,
};

const rowsOf = ({ top, row }: Layout): Record<'single' | 'folder' | 'store' | 'view', TreeRow> => ({
  single: { id: 'single', label: 'ledger.md', level: 0, y: top },
  folder: { id: 'folder', label: 'ledger/', level: 0, y: top },
  store: { id: 'store', label: 'store.md', level: 1, y: top + row, parent: 'folder' },
  view: { id: 'view', label: 'view.md', level: 1, y: top + row * 2, parent: 'folder' },
});

const flashOn = (box: Box, corner: number) => <Flash {...box} corner={corner} />;

const drawingOf = (layout: Layout) => {
  const { canvas, columns, codeInset } = layout;
  const rows = rowsOf(layout);
  const all = Object.values(rows);
  const plan = capsuleOfRow(columns, rows.single);
  const folder = capsuleOfRow(columns, rows.folder);
  const ledger = chipOfRow(columns, rows.single, 'ledger');
  const store = chipOfRow(columns, rows.store, 'store', codeInset);
  const view = chipOfRow(columns, rows.view, 'view', codeInset);
  const group = {
    x: columns.chipX,
    y: ledger.y - GROUP_PAD,
    width: layout.groupWidth,
    height: view.y + view.height - ledger.y + GROUP_PAD * 2,
  };
  const captionY = layout.top - 40;

  return (
    <>
      <Stage {...canvas} />
      <FigureText x={columns.treeX + 4} y={captionY} kind='caps'>
        plan
      </FigureText>
      <FigureText x={columns.chipX + 4} y={captionY} kind='caps'>
        code
      </FigureText>
      <Part steps={[1]} until={GROWN_STEP}>
        <Added step={1} box={ledger} corner={CHIP_CORNER}>
          <WorkChip x={ledger.x} y={ledger.y} name='ledger' />
        </Added>
      </Part>
      <Part steps={[PLAN_STEP]} until={GROWN_STEP}>
        <Link columns={columns} row={rows.single} delay={500} />
      </Part>
      <Part steps={[PLAN_STEP]} until={SPLIT_STEP}>
        <Added step={PLAN_STEP} box={plan} corner={CAPSULE_CORNER}>
          <Branch rows={[rows.single]} all={all} columns={columns} />
        </Added>
      </Part>
      <Part steps={[GROWN_STEP]}>
        <CodeGroup box={group} name='ledger' nameY={ledger.y} />
        <Added step={GROWN_STEP} box={store} corner={CHIP_CORNER}>
          <WorkChip x={store.x} y={store.y} name='store' />
        </Added>
        <Added step={GROWN_STEP} box={view} corner={CHIP_CORNER}>
          <WorkChip x={view.x} y={view.y} name='view' />
        </Added>
      </Part>
      <Part steps={[SPLIT_STEP]}>
        <Added step={SPLIT_STEP} box={folder} corner={CAPSULE_CORNER}>
          <Branch rows={[rows.folder, rows.store, rows.view]} all={all} columns={columns} />
        </Added>
        <Link columns={columns} row={rows.store} inset={codeInset} delay={900} />
        <Link columns={columns} row={rows.view} inset={codeInset} delay={1100} />
      </Part>
      <OnArrival actor={AGENT} stop={0}>
        {flashOn(ledger, CHIP_CORNER)}
      </OnArrival>
      <SessionAgent canvas={canvas} legs={[ledger, plan, store, folder].map(besideLeg)} />
      <NextAgents
        canvas={canvas}
        stepCount={STEPS.length}
        stops={[
          { leg: besideLeg(store), act: flashOn(store, CHIP_CORNER) },
          {
            leg: besideLeg(capsuleOfRow(columns, rows.store)),
            act: flashOn(capsuleOfRow(columns, rows.store), CAPSULE_CORNER),
          },
          {
            leg: besideLeg(capsuleOfRow(columns, rows.view)),
            act: flashOn(capsuleOfRow(columns, rows.view), CAPSULE_CORNER),
          },
          { leg: besideLeg(view), act: flashOn(view, CHIP_CORNER) },
        ]}
      />
    </>
  );
};

export const TheWorkAndTheTreeReshaped = () => (
  <StoryStop story={STORY} index={3} name={NAME} steps={STEPS}>
    <Figure
      label={LABEL}
      summary={SUMMARY}
      steps={STEPS}
      wide={{ ...WIDE.canvas, drawing: drawingOf(WIDE) }}
      tall={{ ...TALL.canvas, drawing: drawingOf(TALL) }}
      isNarrated={false}
    />
  </StoryStop>
);
