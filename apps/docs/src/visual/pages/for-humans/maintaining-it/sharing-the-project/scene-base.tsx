import { Rail } from '@/figure/drawings/history';
import { Place } from '@/figure/drawings/place';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Pools } from '@/figure/drawings/pool';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { CodeBox } from '@/visual/pages/for-humans/code-box';
import { type ExamplePlanId, ExampleWork } from '@/visual/pages/for-humans/example';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';

import { PROJECT_STEP, type Scene, planOf } from './scene';

const PLAN_IDS: ExamplePlanId[] = ['root', 'website', 'payments', 'signIn', 'account', 'refunds'];

interface SceneBaseProps {
  scene: Scene;
}

export const SceneBase = ({ scene }: SceneBaseProps) => (
  <>
    <Pools pools={scene.pools} />
    <Place {...scene.project} name='project' delay={100} steps={[PROJECT_STEP]} />
    <CodeBox box={scene.code} steps={[PROJECT_STEP]} />
    <ExampleWork layout={scene.work} groupSteps={[PROJECT_STEP]} leafSteps={[PROJECT_STEP]} delay={250} />
    <OwnerOutline {...scene.outline} owner='project' label='plan folders' delay={150} steps={[PROJECT_STEP]} />
    <PlanTree plans={PLAN_IDS.map(id => planOf(scene, id))} delay={350} steps={[PROJECT_STEP]} />
    <Rail d={scene.main} comets={1} periodMs={7000} delay={300} steps={[PROJECT_STEP]} />
    <Part steps={[PROJECT_STEP]}>
      <FigureText x={scene.mainLabel.x} y={scene.mainLabel.y} kind='mono' className='fill-ink/60' delay={400}>
        main
      </FigureText>
    </Part>
  </>
);
