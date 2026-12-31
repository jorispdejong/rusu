import type { Point } from '@/figure/look/point';

import { ChangingNote } from './changing-note';
import { type VersionChange, versionName } from './version';

interface VersionNoteProps {
  at: Point;
  version: VersionChange;
}

export const VersionNote = ({ at, version: { before, after, changeAt, delay } }: VersionNoteProps) => (
  <ChangingNote at={at} before={versionName(before)} after={versionName(after)} changeAt={changeAt} delay={delay} />
);
