import { Sheet } from '@/figure/drawings/sheet';
import type { Owner } from '@/figure/look/owner';
import type { Box } from '@/figure/look/point';

const NAME_LEFT = 28;
const NAME_MIDDLE = 26;

interface RemovedSheetProps {
  box: Box;
  name: string;
  owner: Owner;
  strikeWidth: number;
}

export const RemovedSheet = ({ box, name, owner, strikeWidth }: RemovedSheetProps) => (
  <g data-act='' style={{ animation: 'figure-gone 700ms ease-out 1400ms both' }}>
    <g opacity='0.45'>
      <Sheet {...box} name={name} owner={owner}>
        <line
          x1={box.x + NAME_LEFT}
          x2={box.x + NAME_LEFT + strikeWidth}
          y1={box.y + NAME_MIDDLE}
          y2={box.y + NAME_MIDDLE}
          strokeWidth='1.6'
          className='stroke-ink'
        />
      </Sheet>
    </g>
  </g>
);
