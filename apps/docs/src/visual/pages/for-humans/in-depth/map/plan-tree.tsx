import { cn } from '@rusu/ui/class-names';

import type { Box } from '@/figure/look/point';

import { FaintGroup, LitGroup } from './shapes';

const PLANS = {
  root: { x: 123, y: 94, width: 30 },
  website: { x: 102, y: 118, width: 28 },
  payments: { x: 147, y: 118, width: 28 },
  signIn: { x: 97, y: 142, width: 18 },
  account: { x: 121, y: 142, width: 18 },
  refunds: { x: 152, y: 142, width: 18 },
} as const;

export type MapPlan = keyof typeof PLANS;

const PLAN_ORDER = Object.keys(PLANS) as MapPlan[];
const PLAN_HEIGHT = 12;
const TREE: Box = { x: 92, y: 70, width: 92, height: 94 };
const BRANCHES =
  'M138 106 C138 114 116 110 116 118 M138 106 C138 114 161 110 161 118 M116 130 C116 138 106 134 106 142 M116 130 C116 138 130 134 130 142 M161 130 L161 142';

export const FaintPlanTree = () => (
  <g>
    <FaintGroup {...TREE} />
    <path d={BRANCHES} strokeWidth='1.4' className='stroke-ink/12' />
    {PLAN_ORDER.map(plan => (
      <rect key={plan} {...PLANS[plan]} height={PLAN_HEIGHT} rx={PLAN_HEIGHT / 2} className='fill-ink/8' />
    ))}
  </g>
);

interface LitPlanTreeProps {
  marked: MapPlan[];
}

export const LitPlanTree = ({ marked }: LitPlanTreeProps) => (
  <g>
    <LitGroup {...TREE} owner='project' name='plan folders' />
    <path d={BRANCHES} strokeWidth='1.4' className='stroke-cyan/60' />
    {PLAN_ORDER.map(plan => {
      const isMarked = marked.includes(plan);
      return (
        <rect
          key={plan}
          {...PLANS[plan]}
          height={PLAN_HEIGHT}
          rx={PLAN_HEIGHT / 2}
          strokeWidth='1.5'
          className={cn(
            'stroke-cyan',
            isMarked ? 'fill-cyan' : 'fill-surface',
            marked.length > 0 && !isMarked && 'opacity-40',
          )}
        />
      );
    })}
  </g>
);
