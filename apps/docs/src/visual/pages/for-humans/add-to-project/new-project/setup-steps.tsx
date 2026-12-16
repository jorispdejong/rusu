import { PopCheck } from '@/figure/drawings/effects';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { FigureText } from '@/figure/look/figure-text';
import type { Owner } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import type { Box, Row } from '@/visual/pages/for-humans/parts';

import { AGREED_STEP, DESCRIPTION, DONE_STEP, DRAFT_STEP, MANUALS_STEP, OFFER_STEP, PICK_STEP } from './setup-chat';

export type SetupStepsLayout = {
  manuals: { outline: Box; rows: Row[]; agent: Point };
  project: { outline: Box; agent: Point };
  options: { outline: Box; rows: Row[]; agent: Point };
};

type Option = { name: string; owner: Owner; file?: string };

const MANUALS: { name: string; owner: Owner }[] = [
  { name: 'HOW_TO_WRITE_PROJECT_MD.md', owner: 'engine' },
  { name: 'INSTRUCTIONS.md', owner: 'engine' },
  { name: 'plans/README.md', owner: 'project' },
  { name: 'PROJECT.md', owner: 'project' },
  { name: 'USER.md', owner: 'user' },
];

const OPTIONS: Option[] = [
  { name: 'the stack', owner: 'project', file: 'PROJECT.md' },
  { name: 'the way of working', owner: 'project' },
  { name: 'you', owner: 'user' },
  { name: 'the first plan', owner: 'project', file: 'plans/' },
];

const WRITTEN = 'in plans/README.md and PROJECT.md';
const SKIPPED = 'skipped';
const TEXT_INSET = 20;
const DRAFT_DROP = 33;
const WRITTEN_DROP = 57;
const MARK_INSET = 20;
const OUTLINE_CORNER = 14;

export const WIDE_SETUP_STEPS: SetupStepsLayout = {
  manuals: {
    outline: { x: 390, y: 72, width: 510, height: 100 },
    rows: [
      { x: 402, y: 86, width: 252 },
      { x: 662, y: 86, width: 152 },
      { x: 402, y: 128, width: 152 },
      { x: 562, y: 128, width: 116 },
      { x: 686, y: 128, width: 92 },
    ],
    agent: { x: 836, y: 146 },
  },
  project: { outline: { x: 390, y: 196, width: 510, height: 74 }, agent: { x: 836, y: 196 } },
  options: {
    outline: { x: 390, y: 294, width: 510, height: 124 },
    rows: [
      { x: 402, y: 314, width: 238 },
      { x: 650, y: 314, width: 238 },
      { x: 402, y: 364, width: 238 },
      { x: 650, y: 364, width: 238 },
    ],
    agent: { x: 836, y: 294 },
  },
};

export const TALL_SETUP_STEPS: SetupStepsLayout = {
  manuals: {
    outline: { x: 22, y: 486, width: 316, height: 152 },
    rows: [
      { x: 34, y: 504, width: 252 },
      { x: 34, y: 546, width: 152 },
      { x: 34, y: 588, width: 152 },
      { x: 194, y: 546, width: 132 },
      { x: 194, y: 588, width: 132 },
    ],
    agent: { x: 310, y: 522 },
  },
  project: { outline: { x: 22, y: 676, width: 316, height: 76 }, agent: { x: 290, y: 676 } },
  options: {
    outline: { x: 22, y: 790, width: 316, height: 242 },
    rows: [
      { x: 34, y: 814, width: 292 },
      { x: 34, y: 866, width: 292 },
      { x: 34, y: 918, width: 292 },
      { x: 34, y: 970, width: 292 },
    ],
    agent: { x: 290, y: 790 },
  },
};

const Manuals = ({ layout }: { layout: SetupStepsLayout['manuals'] }) => (
  <Part steps={[MANUALS_STEP]}>
    <Added step={MANUALS_STEP} box={layout.outline} corner={OUTLINE_CORNER}>
      <OwnerOutline {...layout.outline} owner='engine' label='read first' />
      {MANUALS.map(({ name, owner }, index) => (
        <Block key={name} {...layout.rows[index]!} name={name} owner={owner} />
      ))}
    </Added>
  </Part>
);

const Project = ({ layout: { outline } }: { layout: SetupStepsLayout['project'] }) => (
  <>
    <Part steps={[DRAFT_STEP]}>
      <Added step={DRAFT_STEP} box={outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...outline} owner='project' label='the project' />
        <FigureText x={outline.x + TEXT_INSET} y={outline.y + DRAFT_DROP}>
          {DESCRIPTION}
        </FigureText>
      </Added>
    </Part>
    <Part steps={[AGREED_STEP]}>
      <FigureText x={outline.x + TEXT_INSET} y={outline.y + WRITTEN_DROP} kind='note'>
        {WRITTEN}
      </FigureText>
      <PopCheck x={outline.x + outline.width - MARK_INSET * 1.6} y={outline.y + outline.height / 2} />
    </Part>
  </>
);

const OpenMark = ({ row }: { row: Row }) => (
  <circle
    cx={row.x + row.width - MARK_INSET}
    cy={row.y + ROW_HEIGHT / 2}
    r='8'
    fill='none'
    strokeWidth='1.6'
    className='stroke-ink/35'
  />
);

const OfferedRow = ({ option: { name, owner }, row }: { option: Option; row: Row }) => (
  <>
    <FolderRow {...row} name={name} owner={owner} nameKind='thing' />
    <OpenMark row={row} />
  </>
);

const PickedRow = ({ option: { name, owner, file }, row }: { option: Option; row: Row }) => (
  <StepGate
    from={DONE_STEP}
    otherwise={<FolderRow {...row} name={name} owner={owner} nameKind='thing' state='holds' />}
  >
    <FolderRow {...row} name={name} owner={owner} nameKind='thing' state='holds' note={file} />
  </StepGate>
);

const SkippedRow = ({ option: { name, owner }, row }: { option: Option; row: Row }) => (
  <g opacity='0.5'>
    <FolderRow {...row} name={name} owner={owner} nameKind='thing' note={SKIPPED} />
  </g>
);

const Options = ({ layout }: { layout: SetupStepsLayout['options'] }) => (
  <Part steps={[OFFER_STEP, PICK_STEP, DONE_STEP]}>
    <Added step={OFFER_STEP} box={layout.outline} corner={OUTLINE_CORNER}>
      <OwnerOutline {...layout.outline} owner='user' label='what you know already' />
      {OPTIONS.map((option, index) => {
        const row = layout.rows[index]!;
        const Answered = option.file ? PickedRow : SkippedRow;

        return (
          <StepGate key={option.name} from={PICK_STEP} otherwise={<OfferedRow option={option} row={row} />}>
            <Answered option={option} row={row} />
          </StepGate>
        );
      })}
    </Added>
  </Part>
);

export const SetupSteps = ({ layout }: { layout: SetupStepsLayout }) => (
  <>
    <Manuals layout={layout.manuals} />
    <Project layout={layout.project} />
    <Options layout={layout.options} />
  </>
);
