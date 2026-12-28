import { FileCard } from '@/figure/drawings/file-card';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { cardBox } from '@/visual/pages/for-humans/parts';

import type { VersionChange } from './version';
import { VersionNote } from './version-note';

export type RecordLayout = { card: Point; versionAt: Point };

const RECORD_NAME = '_rusu/rusu.toml';
const RECORD_DELAY_MS = 300;

export const recordBox = ({ card }: RecordLayout): Box => cardBox(card, RECORD_NAME);

interface EngineRecordProps {
  layout: RecordLayout;
  step: number;
  version: VersionChange;
}

export const EngineRecord = ({ layout, step, version }: EngineRecordProps) => (
  <Part steps={[step]}>
    <FileCard {...layout.card} name={RECORD_NAME} owner='engine' delay={RECORD_DELAY_MS} />
    <g>
      <VersionNote at={layout.versionAt} version={version} />
    </g>
  </Part>
);
