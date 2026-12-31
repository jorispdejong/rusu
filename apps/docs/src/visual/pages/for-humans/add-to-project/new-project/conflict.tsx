import { FolderRow } from '@/figure/drawings/folder-row';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import type { Row } from '@/visual/pages/for-humans/parts';

import { CONFLICT_STEP, FINISH_STEP, SETTLE_STEP } from './placing-chat';
import { INIT } from './project-files';

const NEEDED = { name: 'rusu/CLAUDE.md', owner: 'engine' } as const;
const BACKUP = { name: 'project/CLAUDE.md', owner: 'project' } as const;
const CORNER = 16;

interface ConflictProps {
  outline: Box;
  rows: Row[];
}

export const Conflict = ({ outline, rows }: ConflictProps) => {
  const [needed, backup] = rows;

  return (
    <Part steps={[CONFLICT_STEP]} until={FINISH_STEP}>
      <Added step={CONFLICT_STEP} box={outline} corner={CORNER}>
        <rect
          {...outline}
          rx={CORNER}
          strokeWidth='1.8'
          strokeLinecap='round'
          strokeDasharray='2 5'
          className='fill-coral/6 stroke-coral'
        />
        <FigureText x={outline.x + 20} y={outline.y + 28} kind='path'>
          {INIT}
        </FigureText>
        <StepGate from={SETTLE_STEP} otherwise={<FolderRow {...needed!} {...NEEDED} delay={200} />}>
          <FolderRow {...needed!} {...NEEDED} state='struck' />
        </StepGate>
        <FolderRow {...backup!} {...BACKUP} delay={350} />
      </Added>
    </Part>
  );
};
