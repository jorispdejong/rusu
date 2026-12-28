import { FileCard, cardBox } from '@/figure/drawings/file-card';
import type { Box, Point } from '@/figure/look/point';

import { chipBox } from './parts';
import { CHIP_CORNER, WorkChip } from './work-group';

const CARD_CORNER = 14;
const DELAY = 300;

export const itemBox = (at: Point, name: string, isCompact: boolean): Box =>
  isCompact ? chipBox(at, name) : cardBox(at, name);

export const itemCorner = (isCompact: boolean): number => (isCompact ? CHIP_CORNER : CARD_CORNER);

interface ItemProps {
  at: Point;
  name: string;
  owner: 'engine' | 'outside';
  isCompact: boolean;
}

export const Item = ({ at, name, owner, isCompact }: ItemProps) =>
  isCompact ? (
    <WorkChip {...at} name={name} owner={owner} delay={DELAY} />
  ) : (
    <FileCard {...at} name={name} owner={owner} delay={DELAY} />
  );
