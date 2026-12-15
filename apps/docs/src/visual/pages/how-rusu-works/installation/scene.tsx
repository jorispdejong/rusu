import { Rewrite } from '@/figure/acts/rewrite';
import { TRAVEL_MS, Travel } from '@/figure/acts/travel';
import { CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { FileCard, fileWidth } from '@/figure/drawings/file-card';
import { Commit, Rail } from '@/figure/drawings/history';
import { Place } from '@/figure/drawings/place';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { textWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { Block } from '@/visual/pages/how-rusu-works/block';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, type Row, blockBox } from '@/visual/pages/how-rusu-works/parts';

export type Version = 1 | 2 | 3;

export type SourceLayout = { place: Box; outline: Box; rows: Record<Version, Row> };

export type EngineLayout = { band: Box; blocks: Row[]; versionAt: Point; editedAt: Point };

export type RecordLayout = { card: Point; versionAt: Point };

export type HistoryLayout = { outline: Box; rail: { from: number; to: number; y: number } };

export type Bead = { x: number; label?: string; step: number; delay?: number };

export type WorkspaceRow = 'old' | 'new' | 'local' | 'merged';

export const WORKSPACE_NAME = '_rusu/.upgrade/';

export const WORKSPACE_ROWS: {
  id: WorkspaceRow;
  name: string;
  owner: 'engine' | 'project' | 'agent';
  note: string;
}[] = [
  { id: 'old', name: 'old/', owner: 'engine', note: 'version 2' },
  { id: 'new', name: 'new/', owner: 'engine', note: 'version 3' },
  { id: 'local', name: 'local/', owner: 'project', note: 'edited' },
  { id: 'merged', name: 'merged/', owner: 'agent', note: 'a copy of new/' },
];

export const RECORD_NAME = '_rusu/rusu.toml';
export const RECORD_BOX_HEIGHT = 44;

const ENGINE_PARTS = ['front door', 'manuals', 'hooks'];
const MANUALS = 1;
export const BLOCK_CORNER = 10;
const STAND_GAP = 18;
const NOTE_SIZE = 14;
const NOTE_LOOK = 'fill-ink/65';
const CUT_ROOM = 6;

export const versionName = (version: Version): string => `version ${version}`;

export const recordBox = (record: RecordLayout): Box => ({
  ...record.card,
  width: fileWidth(RECORD_NAME),
  height: RECORD_BOX_HEIGHT,
});

export const besideChip = (at: Point, command: string): Point => {
  const chip = commandChipBox(at, command);
  return { x: chip.x + chip.width + STAND_GAP, y: chip.y + chip.height / 2 };
};

interface SourceProps {
  layout: SourceLayout;
  versions: { version: Version; step: number }[];
}

export const Source = ({ layout, versions }: SourceProps) => {
  const first = versions[0]!.step;

  return (
    <>
      <Place {...layout.place} name='the source of Rusu' isOutside delay={100} steps={[first]} />
      <OwnerOutline {...layout.outline} owner='engine' label='versions' delay={250} steps={[first]} />
      {versions.map(({ version, step }, index) => (
        <Added key={version} step={step} box={blockBox(layout.rows[version])} corner={BLOCK_CORNER}>
          <Block
            {...layout.rows[version]}
            name={versionName(version)}
            nameKind='thing'
            owner='engine'
            delay={step === first ? 350 + index * 120 : 300}
            steps={[step]}
          />
        </Added>
      ))}
    </>
  );
};

interface CommandProps {
  at: Point;
  command: string;
  step: number;
  until?: number;
}

export const Command = ({ at, command, step, until }: CommandProps) => {
  const chip = commandChipBox(at, command);

  return (
    <Part steps={[step]} until={until}>
      <Added step={step} box={chip} corner={chip.height / 2}>
        <CommandChip {...at} command={command} delay={150} />
      </Added>
    </Part>
  );
};

interface ChangingNoteProps {
  at: Point;
  before: string;
  after?: string;
  changeAt?: number;
  delay?: number;
}

const Note = ({ at, text }: { at: Point; text: string }) => (
  <text x={at.x} y={at.y} className={`${NOTE_LOOK} font-text font-medium`} style={{ fontSize: NOTE_SIZE }}>
    {text}
  </text>
);

export const ChangingNote = ({ at, before, after, changeAt, delay = 300 }: ChangingNoteProps) => {
  if (after === undefined || changeAt === undefined) return <Note at={at} text={before} />;

  return (
    <>
      <StepGate from={1} until={changeAt}>
        <Note at={at} text={before} />
      </StepGate>
      <OnStep at={[changeAt]}>
        <Rewrite
          {...at}
          before={before}
          after={after}
          size={NOTE_SIZE}
          look='text'
          delay={delay}
          className={NOTE_LOOK}
        />
      </OnStep>
      <StepGate from={changeAt + 1}>
        <Note at={at} text={after} />
      </StepGate>
    </>
  );
};

const CutNote = ({ at, text, width }: { at: Point; text: string; width: number }) => (
  <>
    <rect x={at.x - CUT_ROOM} y={at.y - 14} width={width + CUT_ROOM * 2} height='20' rx='10' className='fill-surface' />
    <text x={at.x} y={at.y} className={`${NOTE_LOOK} font-text font-medium`} style={{ fontSize: NOTE_SIZE }}>
      {text}
    </text>
  </>
);

const NOTE_UNIT = 0.53;
const noteWidth = (text: string): number => text.length * NOTE_SIZE * NOTE_UNIT;

const STEP_NOTE_PAD = 8;
const STEP_NOTE_RISE = 17;
const STEP_NOTE_HEIGHT = 24;
const STEP_NOTE_LEADING = 20;

interface StepNoteProps {
  at: Point;
  lines: string[];
  step: number;
  until?: number;
}

export const StepNote = ({ at, lines, step, until = step + 1 }: StepNoteProps) => {
  const width = Math.max(...lines.map(line => textWidth(line, NOTE_SIZE)));
  const box = {
    x: at.x - width / 2 - STEP_NOTE_PAD,
    y: at.y - STEP_NOTE_RISE,
    width: width + STEP_NOTE_PAD * 2,
    height: STEP_NOTE_HEIGHT + (lines.length - 1) * STEP_NOTE_LEADING,
  };

  return (
    <Part steps={[step]} until={until}>
      <Added step={step} box={box} corner={8}>
        {lines.map((line, index) => (
          <FigureText key={line} x={at.x} y={at.y + index * STEP_NOTE_LEADING} kind='note' anchor='middle'>
            {line}
          </FigureText>
        ))}
      </Added>
    </Part>
  );
};

interface EngineProps {
  layout: EngineLayout;
  step: number;
  delay?: number;
  version: { before: Version; after?: Version; changeAt?: number; delay?: number };
  editedAt?: number;
}

export const Engine = ({ layout, step, delay = 0, version, editedAt }: EngineProps) => {
  const before = versionName(version.before);
  const after = version.after === undefined ? undefined : versionName(version.after);
  const widest = Math.max(noteWidth(before), after ? noteWidth(after) : 0);
  const manuals = layout.blocks[MANUALS]!;

  return (
    <>
      <OwnerOutline {...layout.band} owner='engine' label='Rusu engine' delay={delay} steps={[step]} />
      {ENGINE_PARTS.map((name, index) => (
        <Block
          key={name}
          {...layout.blocks[index]!}
          name={name}
          nameKind='thing'
          owner='engine'
          delay={delay + 150 + index * 120}
          steps={[step]}
        />
      ))}
      {editedAt !== undefined && (
        <Part steps={[editedAt]}>
          <Added step={editedAt} box={blockBox(manuals)} corner={BLOCK_CORNER}>
            <Block {...manuals} name='manuals' nameKind='thing' owner='project' delay={900} />
            <CutNote at={layout.editedAt} text='edited' width={noteWidth('edited')} />
          </Added>
        </Part>
      )}
      <Part steps={[step]}>
        <rect
          x={layout.versionAt.x - CUT_ROOM}
          y={layout.versionAt.y - 14}
          width={widest + CUT_ROOM * 2}
          height='20'
          rx='10'
          className='fill-surface'
        />
        <ChangingNote
          at={layout.versionAt}
          before={before}
          after={after}
          changeAt={version.changeAt}
          delay={version.delay}
        />
      </Part>
    </>
  );
};

interface RecordProps {
  layout: RecordLayout;
  step: number;
  delay?: number;
  version: { before: Version; after?: Version; changeAt?: number; delay?: number };
  isAdded?: boolean;
}

export const Record = ({ layout, step, delay = 0, version, isAdded = false }: RecordProps) => (
  <Part steps={[step]}>
    <Added step={isAdded ? step : -1} box={recordBox(layout)} corner={13}>
      <FileCard {...layout.card} name={RECORD_NAME} owner='engine' delay={delay} />
    </Added>
    <g>
      <ChangingNote
        at={layout.versionAt}
        before={versionName(version.before)}
        after={version.after === undefined ? undefined : versionName(version.after)}
        changeAt={version.changeAt}
        delay={version.delay}
      />
    </g>
  </Part>
);

interface HistoryProps {
  layout: HistoryLayout;
  step: number;
  beads: Bead[];
}

export const History = ({ layout, step, beads }: HistoryProps) => (
  <>
    <OwnerOutline {...layout.outline} owner='project' label='history' delay={150} steps={[step]} />
    <Rail d={`M ${layout.rail.from} ${layout.rail.y} H ${layout.rail.to}`} comets={1} delay={300} steps={[step]} />
    {beads.map((bead, index) => (
      <Commit
        key={bead.x}
        x={bead.x}
        y={layout.rail.y}
        label={bead.label}
        delay={bead.delay ?? 400 + index * 90}
        steps={[bead.step]}
      />
    ))}
  </>
);

interface CopyProps {
  from: Row;
  band: Box;
  version: Version;
  step: number;
}

export const Copy = ({ from, band, version, step }: CopyProps) => {
  const to = { x: band.x + band.width / 2 - from.width / 2, y: band.y + (band.height - blockBox(from).height) / 2 };

  return (
    <OnStep at={[step]}>
      <Travel from={from} to={to} delay={200}>
        <g data-act='' style={{ animation: `figure-gone 500ms ease-in ${TRAVEL_MS + 700}ms both` }}>
          <Block {...to} width={from.width} name={versionName(version)} nameKind='thing' owner='engine' />
        </g>
      </Travel>
    </OnStep>
  );
};

export const COPY_LANDS_MS = TRAVEL_MS + 400;
