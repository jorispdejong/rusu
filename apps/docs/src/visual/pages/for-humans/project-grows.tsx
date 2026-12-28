import { FileCard } from '@/figure/drawings/file-card';
import { Place } from '@/figure/drawings/place';
import { Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';

import { Agents } from './project-grows-agents';
import { GrowingFolder } from './project-grows-folder';
import { OutsideTools } from './project-grows-outside';
import { type Layout, TALL, WIDE } from './project-grows-scene';
import { FOLDER_STEP, LABEL, PROJECT_STEP, STEPS, SUMMARY } from './project-grows-story';
import { Upkeep } from './project-grows-upkeep';
import { GrowingWork } from './project-grows-work';

const drawingOf = (layout: Layout) => (
  <>
    <Pools pools={layout.pools} />
    <Place {...layout.project} name='project' delay={100} steps={[PROJECT_STEP]} />
    <GrowingWork work={layout.work} />
    <GrowingFolder layout={layout} />
    <FileCard {...layout.agents} name='AGENTS.md' owner='engine' delay={300} steps={[FOLDER_STEP]} />
    <OutsideTools layout={layout} />
    <Upkeep layout={layout} />
    <Agents layout={layout} />
  </>
);

export const ProjectGrows = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
