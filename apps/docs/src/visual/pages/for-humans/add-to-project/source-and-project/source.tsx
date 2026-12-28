import { Place } from '@/figure/drawings/place';
import type { Box } from '@/figure/look/point';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Row, blockBox } from '@/visual/pages/for-humans/parts';

import { BLOCK_CORNER } from './block-corner';
import { type Version, versionName } from './version';

export type SourceLayout = { place: Box; outline: Box; rows: Record<Version, Row> };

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
