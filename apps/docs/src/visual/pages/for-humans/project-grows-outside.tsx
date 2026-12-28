import { Flow } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { Part } from '@/figure/player/part';

import { Added } from './added';
import { Item, itemBox, itemCorner } from './project-grows-item';
import { type Layout, PLACE_CORNER, type ToolSpot } from './project-grows-scene';
import { DESIGN_STEP, REFUNDS_STEP } from './project-grows-story';

interface OutsideToolProps {
  tool: ToolSpot;
  name: string;
  neededBy: 'user' | 'project';
  step: number;
  isCompact: boolean;
}

const OutsideTool = ({ tool, name, neededBy, step, isCompact }: OutsideToolProps) => (
  <Part steps={[step]}>
    <Added step={step} box={itemBox(tool.at, name, isCompact)} corner={itemCorner(isCompact)}>
      <Item at={tool.at} name={name} owner='outside' isCompact={isCompact} />
    </Added>
    <Flow {...tool.flow} owner={neededBy} delay={600} />
  </Part>
);

interface OutsideToolsProps {
  layout: Layout;
}

export const OutsideTools = ({ layout }: OutsideToolsProps) => (
  <>
    <Added step={DESIGN_STEP} box={layout.outside} corner={PLACE_CORNER}>
      <Place {...layout.outside} name='outside' isOutside delay={100} steps={[DESIGN_STEP]} />
    </Added>
    <OutsideTool
      tool={layout.paper}
      name='paper.design'
      neededBy='user'
      step={DESIGN_STEP}
      isCompact={layout.isCompact}
    />
    <OutsideTool
      tool={layout.linear}
      name='linear.app'
      neededBy='project'
      step={REFUNDS_STEP}
      isCompact={layout.isCompact}
    />
  </>
);
