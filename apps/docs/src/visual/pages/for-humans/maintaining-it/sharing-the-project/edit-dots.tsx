import type { Point } from '@/figure/look/point';
import { type ExampleLeaf, exampleLabel } from '@/visual/pages/for-humans/example';
import { chipBox, markOf } from '@/visual/pages/for-humans/parts';

import { type Scene, capsuleOf } from './scene';

const EditDot = ({ x, y }: Point) => (
  <g aria-hidden='true'>
    <circle
      cx={x}
      cy={y}
      r='9'
      fill='none'
      strokeWidth='1.5'
      data-alive=''
      className='origin-center animate-[figure-ping_2.2s_ease-out_infinite] stroke-coral [transform-box:fill-box]'
    />
    <circle cx={x} cy={y} r='5.5' className='fill-coral' />
  </g>
);

interface EditDotsProps {
  scene: Scene;
  leaf: ExampleLeaf;
}

export const EditDots = ({ scene, leaf }: EditDotsProps) => (
  <>
    <EditDot {...markOf(chipBox(scene.work.chips[leaf], exampleLabel(leaf)))} />
    <EditDot {...markOf(capsuleOf(scene, leaf))} />
  </>
);
