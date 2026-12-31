import { TRAVEL_MS, Travel } from '@/figure/acts/travel';
import type { Box } from '@/figure/look/point';
import { OnStep } from '@/figure/player/step-gate';
import { Block } from '@/visual/pages/for-humans/block';
import { type Row, blockBox } from '@/visual/pages/for-humans/parts';

import { type Version, versionName } from './version';

export const COPY_LANDS_MS = TRAVEL_MS + 400;

interface EngineCopyProps {
  from: Row;
  band: Box;
  version: Version;
  step: number;
}

export const EngineCopy = ({ from, band, version, step }: EngineCopyProps) => {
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
