import { ReadSweep } from '@/figure/drawings/effects';
import { Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { RestRepeat } from '@/figure/player/rest-loop';
import { OUTLINE_CORNER } from '@/visual/pages/for-humans/owner-outline';

import { IndexCard, LibraryPlace, ProjectSide, Prompts, Templates } from './library-picture';
import { LIBRARY_SCENES, type LibraryScene } from './scene';

const LABEL =
  'Outside every project. A project holds _rusu/ with PROJECT.md, and its conventions are still empty. The Rusu library stands outside the project, as part of Rusu, and belongs to no one project. It holds templates, a flat list with one template for each language, framework or tool, such as typescript-react, python-fastapi, supabase and playwright. Its index, index.toml, says when a project takes each template, and which other templates it adds to. The library also keeps prompts, such as cleanup and present-to-me, which an install copies into _rusu/prompts/ of the project.';

const SUMMARY =
  'the library stands outside every project, and holds templates with an index that says when each is taken, and prompts';

const STEPS: FigureStep[] = [
  { text: 'a project, whose conventions are still empty' },
  { text: 'the Rusu library stands outside every project' },
  { text: 'it holds templates, a flat list, one for each language, framework or tool' },
  { text: 'its index says when a project takes each template, and what each adds to' },
  { text: 'it also keeps prompts, which an install copies into the project' },
];

const PROJECT_STEP = 1;
const LIBRARY_STEP = 2;
const TEMPLATES_STEP = 3;
const INDEX_STEP = 4;
const PROMPTS_STEP = 5;

const NOTE_LINE = 18;
const REST_SWEEP_MS = 5200;

const drawingOf = (scene: LibraryScene) => (
  <>
    <Pools pools={scene.pools} />
    <ProjectSide scene={scene} steps={[PROJECT_STEP]} />
    <LibraryPlace scene={scene} steps={[LIBRARY_STEP]} />
    <Templates scene={scene} steps={[TEMPLATES_STEP]} addedAt={TEMPLATES_STEP} />
    <IndexCard scene={scene} steps={[INDEX_STEP]} />
    <Part steps={[INDEX_STEP]}>
      <FigureText {...scene.indexNote} kind='note' delay={350}>
        when each is taken
      </FigureText>
      <FigureText x={scene.indexNote.x} y={scene.indexNote.y + NOTE_LINE} kind='note' delay={550}>
        and what each adds to
      </FigureText>
    </Part>
    <Prompts scene={scene} steps={[PROMPTS_STEP]} addedAt={PROMPTS_STEP} />
    <Part steps={[INDEX_STEP]}>
      <RestRepeat everyMs={REST_SWEEP_MS}>
        <ReadSweep {...scene.templates.outline} corner={OUTLINE_CORNER} delay={600} />
      </RestRepeat>
    </Part>
  </>
);

export const OutsideEveryProject = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: LIBRARY_SCENES.wide.width,
      height: LIBRARY_SCENES.wide.height,
      drawing: drawingOf(LIBRARY_SCENES.wide),
    }}
    tall={{
      width: LIBRARY_SCENES.tall.width,
      height: LIBRARY_SCENES.tall.height,
      drawing: drawingOf(LIBRARY_SCENES.tall),
    }}
    isNarrated={false}
  />
);
