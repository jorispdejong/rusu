import { FileCard } from '@/figure/drawings/file-card';
import { FolderCard } from '@/figure/drawings/folder-card';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { Block } from '@/visual/pages/how-rusu-works/block';
import { ExampleWork } from '@/visual/pages/how-rusu-works/example';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { WorkChip } from '@/visual/pages/how-rusu-works/work-group';

import { type LibraryScene, PROMPTS, TEMPLATES } from './scene';

export const INDEX_NAME = 'index.toml';
export const OUTLINE_CORNER = 14;

const NEVER = -1;

export const templateFile = (template: string): string => `${template}.md`;

interface ScenePools {
  scene: LibraryScene;
}

export const LibraryPools = ({ scene }: ScenePools) => (
  <>
    {scene.pools.map(pool => (
      <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
    ))}
  </>
);

interface ProjectSideProps {
  scene: LibraryScene;
  steps: number[];
  addedAt?: number;
}

export const ProjectSide = ({ scene, steps, addedAt = NEVER }: ProjectSideProps) => (
  <>
    <Place {...scene.project} name='project' steps={steps} />
    <ExampleWork layout={scene.work} groupSteps={steps} leafSteps={steps} delay={150} />
    <FolderCard {...scene.folder} name='_rusu/' delay={250} steps={steps}>
      <Block {...scene.manual} name='PROJECT.md' owner='project' delay={400} steps={steps} />
      <Added step={addedAt} box={scene.conventions.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...scene.conventions.outline} owner='project' label='conventions' delay={500} steps={steps} />
      </Added>
    </FolderCard>
  </>
);

interface LibraryPlaceProps {
  scene: LibraryScene;
  steps: number[];
}

export const LibraryPlace = ({ scene, steps }: LibraryPlaceProps) => (
  <Place {...scene.library} name='the Rusu library' isOutside steps={steps} />
);

interface TemplatesProps {
  scene: LibraryScene;
  steps: number[];
  addedAt?: number;
}

export const Templates = ({ scene, steps, addedAt = NEVER }: TemplatesProps) => (
  <Added step={addedAt} box={scene.templates.outline} corner={OUTLINE_CORNER}>
    <OwnerOutline {...scene.templates.outline} owner='user' label='templates' steps={steps} />
    {TEMPLATES.map((template, index) => (
      <WorkChip
        key={template}
        {...scene.templates.chips[template]}
        name={template}
        owner='outside'
        delay={150 + index * 90}
        steps={steps}
      />
    ))}
  </Added>
);

interface PromptsProps {
  scene: LibraryScene;
  steps: number[];
  addedAt?: number;
}

export const Prompts = ({ scene, steps, addedAt = NEVER }: PromptsProps) => (
  <Added step={addedAt} box={scene.prompts.outline} corner={OUTLINE_CORNER}>
    <OwnerOutline {...scene.prompts.outline} owner='user' label='prompts' steps={steps} />
    {PROMPTS.map((prompt, index) => (
      <WorkChip
        key={prompt}
        {...scene.prompts.chips[prompt]}
        name={prompt}
        owner='outside'
        delay={150 + index * 90}
        steps={steps}
      />
    ))}
    <Part steps={steps}>
      <FigureText {...scene.prompts.note} kind='note' delay={400}>
        an install copies them into _rusu/prompts/
      </FigureText>
    </Part>
  </Added>
);

interface IndexCardProps {
  scene: LibraryScene;
  steps: number[];
}

export const IndexCard = ({ scene, steps }: IndexCardProps) => (
  <FileCard {...scene.index} name={INDEX_NAME} owner='outside' delay={150} steps={steps} />
);
