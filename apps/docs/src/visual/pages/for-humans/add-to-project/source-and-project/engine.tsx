import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Row, blockBox } from '@/visual/pages/for-humans/parts';

import { BLOCK_CORNER } from './block-corner';
import { Note, NoteCut } from './note';
import { type VersionChange, versionName } from './version';
import { VersionNote } from './version-note';

export type EngineLayout = { band: Box; blocks: Row[]; versionAt: Point; editedAt: Point };

const ENGINE_PARTS = ['front door', 'manuals', 'git hook'];
const MANUALS = 1;
const EDITED = 'edited';
const ENGINE_DELAY_MS = 200;

export const manualsBox = (layout: EngineLayout): Box => blockBox(layout.blocks[MANUALS]!);

interface EditedManualsProps {
  layout: EngineLayout;
  step: number;
}

const EditedManuals = ({ layout, step }: EditedManualsProps) => (
  <Part steps={[step]}>
    <Added step={step} box={manualsBox(layout)} corner={BLOCK_CORNER}>
      <Block {...layout.blocks[MANUALS]!} name='manuals' nameKind='thing' owner='project' delay={900} />
      <NoteCut at={layout.editedAt} texts={[EDITED]} />
      <Note at={layout.editedAt} text={EDITED} />
    </Added>
  </Part>
);

interface EngineProps {
  layout: EngineLayout;
  step: number;
  version: VersionChange;
  editedAt?: number;
}

export const Engine = ({ layout, step, version, editedAt }: EngineProps) => (
  <>
    <OwnerOutline {...layout.band} owner='engine' label='Rusu engine' delay={ENGINE_DELAY_MS} steps={[step]} />
    {ENGINE_PARTS.map((name, index) => (
      <Block
        key={name}
        {...layout.blocks[index]!}
        name={name}
        nameKind='thing'
        owner='engine'
        delay={ENGINE_DELAY_MS + 150 + index * 120}
        steps={[step]}
      />
    ))}
    {editedAt !== undefined && <EditedManuals layout={layout} step={editedAt} />}
    <Part steps={[step]}>
      <NoteCut at={layout.versionAt} texts={[versionName(version.before), versionName(version.after)]} />
      <VersionNote at={layout.versionAt} version={version} />
    </Part>
  </>
);
