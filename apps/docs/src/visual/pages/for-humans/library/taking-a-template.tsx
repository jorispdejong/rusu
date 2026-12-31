import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import type { Route } from '@/figure/agent/route';
import { Choice } from '@/figure/drawings/choice';
import { CommandChip } from '@/figure/drawings/command-chip';
import { ReadSweep, WriteMark } from '@/figure/drawings/effects';
import { CARD_CORNER, cardBox } from '@/figure/drawings/file-card';
import { Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { Part } from '@/figure/player/part';
import { RestRepeat } from '@/figure/player/rest-loop';
import { OnStep } from '@/figure/player/step-gate';
import { stepsFrom } from '@/figure/player/step-sequence';
import { BLOCK_CORNER, Block } from '@/visual/pages/for-humans/block';
import { OUTLINE_CORNER } from '@/visual/pages/for-humans/owner-outline';
import { blockBox, chipBox } from '@/visual/pages/for-humans/parts';
import { CHIP_CORNER } from '@/visual/pages/for-humans/work-group';

import { INDEX_NAME, IndexCard, LibraryPlace, ProjectSide, Prompts, Templates, templateFile } from './library-picture';
import { LIBRARY_SCENES, type LibraryScene, TAKEN_STACK } from './scene';

const LABEL =
  'Taking a template. Agent a7f2 is about to write Next.js in the website of the project, and no convention of the project names Next.js. It runs rusu library list, which reads the index of the library and no template. The index says typescript-nextjs fits, and that it adds to two more templates, typescript-react and typescript-best-practices. The agent asks the user whether to take the three, and the user answers yes. It runs rusu library show, which brings each template into the conventions of the project, at the version of Rusu the project holds. Each gets a line in PROJECT.md, and from then on the text is the project’s own.';

const SUMMARY =
  'an agent lists the library, asks the user, and writes the templates it takes into the conventions of the project';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'is about to write Next.js in website/, and no convention names it' },
  { agent: 'a7f2', text: 'runs rusu library list, which reads the index and no template' },
  { text: 'the index says typescript-nextjs fits, and that it adds to two more templates' },
  { agent: 'a7f2', text: 'asks the user whether to take the three, and the user answers yes' },
  { agent: 'a7f2', text: 'runs rusu library show, and each template comes in at the version the project holds' },
  { agent: 'a7f2', text: 'gives each a line in PROJECT.md, and the text is the project’s own' },
];

const ALL_STEPS = stepsFrom(1, STEPS.length);
const LIST_STEP = 2;
const FIT_STEP = 3;
const ASK_STEP = 4;
const SHOW_STEP = 5;
const OWN_STEP = 6;

const AGENT = 'a7f2';
const AT_WORK = 0;
const AT_LIST = 1;
const AT_ASK = 2;
const AT_SHOW = 3;
const AT_OWN = 4;
const AGENT_STOPS = [AT_WORK, AT_LIST, AT_LIST, AT_ASK, AT_SHOW, AT_OWN];

const TRAVEL_GAP_MS = 450;
const FIT_READ_MS = 500;
const FIT_GAP_MS = 400;
const CHECK_INSET = 18;
const REST_READ_MS = 5200;

const routeOf = (scene: LibraryScene): Route => ({
  from: scene.agent.from,
  legs: [scene.agent.work, scene.agent.list, scene.agent.ask, scene.agent.show, scene.agent.own],
});

const drawingOf = (scene: LibraryScene) => {
  const { conventions, templates, manual } = scene;
  const manualBox = blockBox(manual);
  const indexBox = cardBox(scene.index, INDEX_NAME);

  return (
    <>
      <Pools pools={scene.pools} />
      <ProjectSide scene={scene} steps={ALL_STEPS} />
      <LibraryPlace scene={scene} steps={ALL_STEPS} />
      <Templates scene={scene} steps={ALL_STEPS} />
      <Prompts scene={scene} steps={ALL_STEPS} />
      <IndexCard scene={scene} steps={ALL_STEPS} />
      <Part steps={[LIST_STEP, FIT_STEP, ASK_STEP]} until={SHOW_STEP}>
        <CommandChip {...scene.command} command='rusu library list' />
      </Part>
      <Part steps={[SHOW_STEP]}>
        <CommandChip {...scene.command} command='rusu library show' />
      </Part>
      <OnArrival actor={AGENT} stop={AT_WORK}>
        <ReadSweep {...manualBox} corner={BLOCK_CORNER} />
        <ReadSweep {...conventions.outline} corner={OUTLINE_CORNER} delay={300} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_LIST}>
        <ReadSweep {...indexBox} corner={CARD_CORNER} />
      </OnArrival>
      <OnStep at={[FIT_STEP]}>
        <ReadSweep {...indexBox} corner={CARD_CORNER} />
        {TAKEN_STACK.map((template, index) => (
          <ReadSweep
            key={template}
            {...chipBox(templates.chips[template], template)}
            corner={CHIP_CORNER}
            delay={FIT_READ_MS + index * FIT_GAP_MS}
          />
        ))}
      </OnStep>
      <User {...scene.user} label='user' steps={[ASK_STEP]} />
      <Choice {...scene.choice} delay={500} steps={[ASK_STEP]} />
      <Part steps={[SHOW_STEP, OWN_STEP]}>
        {TAKEN_STACK.map((template, index) => {
          const slot = conventions.slots[index]!;
          return (
            <Travel key={template} from={templates.chips[template]} to={slot} delay={300 + index * TRAVEL_GAP_MS}>
              <Block {...slot} name={templateFile(template)} owner='project' />
            </Travel>
          );
        })}
      </Part>
      <OnArrival actor={AGENT} stop={AT_OWN}>
        <WriteMark
          {...manualBox}
          corner={BLOCK_CORNER}
          check={{ x: manualBox.x + manualBox.width - CHECK_INSET, y: manualBox.y + manualBox.height / 2 }}
        />
      </OnArrival>
      <Part steps={[OWN_STEP]}>
        <RestRepeat everyMs={REST_READ_MS}>
          <ReadSweep {...conventions.outline} corner={OUTLINE_CORNER} delay={1800} />
        </RestRepeat>
      </Part>
      <Actor id={AGENT} route={routeOf(scene)} stepStops={AGENT_STOPS} restStop={AT_OWN} rest='stay' names={[AGENT]} />
    </>
  );
};

export const TakingATemplate = () => (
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
