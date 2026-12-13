import { useId } from 'react';

import { SoftShadow } from '@/figure/depth';
import { FolderRow, ROW_HEIGHT, type RowState } from '@/figure/folder-row';
import type { Owner } from '@/figure/owner';
import type { Point } from '@/figure/point';
import { Travel } from '@/figure/travel';

interface CarriedRowProps {
  from: Point;
  to: Point;
  width: number;
  name: string;
  owner: Owner;
  note?: string;
  state?: RowState;
  delay?: number;
}

export const CarriedRow = ({ from, to, width, name, owner, note, state, delay = 0 }: CarriedRowProps) => {
  const shadowId = useId();

  return (
    <Travel from={from} to={to} delay={delay}>
      <defs>
        <SoftShadow id={shadowId} lift={8} blur={9} />
      </defs>
      <rect
        x={to.x}
        y={to.y}
        width={width}
        height={ROW_HEIGHT}
        rx='12'
        filter={`url(#${shadowId})`}
        className='fill-surface'
      />
      <FolderRow x={to.x} y={to.y} width={width} name={name} owner={owner} note={note} state={state} />
    </Travel>
  );
};
