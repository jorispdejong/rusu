import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Leg, type Route } from '@/figure/agent/route';
import { ReadSweep, WriteMark } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { type SheetSpot, lineBoxes, sheetHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { RestRepeat } from '@/figure/player/rest-loop';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/how-rusu-works/added';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

import { templateFile } from './library-picture';
import { TAKEN } from './scene';

type OwnedScene = {
  width: number;
  height: number;
  project: Box;
  folder: Box;
  own: SheetSpot;
  library: Box;
  template: SheetSpot;
  note: Point;
  record: Point;
  agent: { from: Point; stand: Leg };
};

const LABEL =
  'Owned by the project. typescript-react.md stands in the Rusu library and in the conventions of the project, with the same text. Agent e41b fits a rule of the project’s copy to this project: class names go through cn() in lib/ui. Later the template in the library changes, in a newer version of Rusu: no useMemo and no useCallback. The project keeps no record of the template, so the change never reaches it. The project keeps its own text.';

const SUMMARY =
  'a template that is taken is the project’s own text, and a later change to the template never reaches it';

const STEPS: FigureStep[] = [
  { text: 'the template and the project’s copy hold the same text' },
  { agent: 'e41b', text: 'fits a rule of the project’s copy to this project' },
  {
    text: 'the template changes in a newer version of Rusu, and the project, with no record of it, keeps its own text',
  },
];

const SAME_STEP = 1;
const FIT_STEP = 2;
const CHANGE_STEP = 3;
const ALL_STEPS = [SAME_STEP, FIT_STEP, CHANGE_STEP];

const STATE_RULE = 'Shared state lives in Zustand stores.';
const HOOK_RULE = 'No useMemo.';
const HOOK_RULE_LATER = 'No useMemo and no useCallback.';
const CLASS_RULE = 'Class names go through cn().';
const CLASS_RULE_HERE = 'Class names go through cn() in lib/ui.';
const FITTED_LINE = 2;

const OWN_LINES: SheetLine[] = [
  { text: STATE_RULE },
  { text: HOOK_RULE },
  { text: CLASS_RULE_HERE, change: { step: FIT_STEP, before: { text: CLASS_RULE } } },
];

const TEMPLATE_LINES: SheetLine[] = [
  { text: STATE_RULE },
  { text: HOOK_RULE_LATER, change: { step: CHANGE_STEP, before: { text: HOOK_RULE } } },
  { text: CLASS_RULE },
];

const AGENT = 'e41b';
const AT_SHEET = 0;
const AGENT_STOPS = [ABSENT, AT_SHEET, AT_SHEET];

const SHEET_CORNER = 20;
const LINE_CORNER = 11;
const CHECK_INSET = 17;
const CHECK_DROP = 16;
const REST_READ_MS = 5600;

const PLACE_HEAD = 44;
const PLACE_NAME_DROP = 34;
const RECORD_INSET = 20;
const FOLDER_HEAD = 52;
const PAD = 16;
const GAP = 24;

const sheetBox = (spot: SheetSpot, lines: SheetLine[]): Box => ({
  x: spot.x,
  y: spot.y,
  width: spot.width,
  height: sheetHeight(spot, lines),
});

const wideScene = (): OwnedScene => {
  const project: Box = { x: 20, y: 14, width: 420, height: 0 };
  const own: SheetSpot = { x: 56, y: project.y + PLACE_HEAD + FOLDER_HEAD, width: 348 };
  const ownBottom = own.y + sheetHeight(own, OWN_LINES);
  const folder: Box = {
    x: 36,
    y: project.y + PLACE_HEAD,
    width: 388,
    height: ownBottom + PAD - project.y - PLACE_HEAD,
  };
  const height = folder.y + folder.height + PAD - project.y;
  return {
    width: 940,
    height: project.y + height + 14,
    project: { ...project, height },
    folder,
    own,
    library: { x: 500, y: project.y, width: 420, height },
    template: { x: 536, y: own.y, width: 348 },
    note: { x: 884, y: own.y - 16 },
    record: { x: project.x + project.width - RECORD_INSET, y: project.y + PLACE_NAME_DROP },
    agent: { from: { x: 470, y: 420 }, stand: { to: { x: 470, y: 284 }, tag: 'above' } },
  };
};

const tallScene = (): OwnedScene => {
  const project: Box = { x: 6, y: 6, width: 348, height: 0 };
  const own: SheetSpot = { x: 26, y: project.y + PLACE_HEAD + FOLDER_HEAD, width: 308 };
  const ownBottom = own.y + sheetHeight(own, OWN_LINES);
  const folder: Box = {
    x: 14,
    y: project.y + PLACE_HEAD,
    width: 332,
    height: ownBottom + PAD - project.y - PLACE_HEAD,
  };
  const projectHeight = folder.y + folder.height + PAD - project.y;
  const libraryY = project.y + projectHeight + GAP;
  const template: SheetSpot = { x: 26, y: libraryY + PLACE_HEAD + 12, width: 308 };
  const libraryHeight = template.y + sheetHeight(template, TEMPLATE_LINES) + PAD - libraryY;
  return {
    width: 360,
    height: libraryY + libraryHeight + 8,
    project: { ...project, height: projectHeight },
    folder,
    own,
    library: { x: 6, y: libraryY, width: 348, height: libraryHeight },
    template,
    note: { x: 334, y: libraryY + 34 },
    record: { x: project.x + project.width - RECORD_INSET, y: project.y + PLACE_NAME_DROP },
    agent: { from: { x: -40, y: 88 }, stand: { to: { x: 320, y: 86 }, tag: 'left' } },
  };
};

const SCENES = { wide: wideScene(), tall: tallScene() } as const;

const routeOf = (scene: OwnedScene): Route => ({ from: scene.agent.from, legs: [scene.agent.stand] });

const drawingOf = (scene: OwnedScene) => {
  const fitted = lineBoxes(scene.own, OWN_LINES)[FITTED_LINE]!;
  const templateBox = sheetBox(scene.template, TEMPLATE_LINES);
  const ownBox = sheetBox(scene.own, OWN_LINES);
  const name = templateFile(TAKEN);

  return (
    <>
      <Pool cx={scene.own.x + scene.own.width / 2} cy={ownBox.y + ownBox.height / 2} r={230} colour='cyan' />
      <Pool
        cx={templateBox.x + templateBox.width / 2}
        cy={templateBox.y + templateBox.height / 2}
        r={220}
        colour='blue'
      />
      <Place {...scene.project} name='project' steps={ALL_STEPS} />
      <FolderCard {...scene.folder} name='_rusu/conventions/' delay={200} steps={ALL_STEPS}>
        <Sheet {...scene.own} owner='project' name={name} lines={OWN_LINES} delay={350} steps={ALL_STEPS} />
      </FolderCard>
      <Place {...scene.library} name='the Rusu library' isOutside steps={ALL_STEPS} />
      <Added step={CHANGE_STEP} box={templateBox} corner={SHEET_CORNER}>
        <Sheet {...scene.template} owner='outside' name={name} lines={TEMPLATE_LINES} delay={350} steps={ALL_STEPS} />
      </Added>
      <Part steps={ALL_STEPS}>
        <StepGate
          from={CHANGE_STEP}
          otherwise={
            <FigureText {...scene.note} kind='note' anchor='end' delay={500}>
              the version taken
            </FigureText>
          }
        >
          <FigureText {...scene.note} kind='note' anchor='end' className='fill-blue'>
            a newer version
          </FigureText>
        </StepGate>
      </Part>
      <Part steps={[CHANGE_STEP]}>
        <FigureText {...scene.record} kind='note' anchor='end' delay={900}>
          keeps no record of the template
        </FigureText>
      </Part>
      <OnArrival actor={AGENT} stop={AT_SHEET}>
        <WriteMark
          x={fitted.x}
          y={fitted.y}
          width={fitted.width}
          height={fitted.height}
          check={{ x: fitted.x + fitted.width - CHECK_INSET, y: fitted.y + CHECK_DROP }}
        />
      </OnArrival>
      <Part steps={[CHANGE_STEP]}>
        <RestRepeat everyMs={REST_READ_MS}>
          <ReadSweep {...fitted} corner={LINE_CORNER} delay={1600} />
        </RestRepeat>
      </Part>
      <Actor
        id={AGENT}
        route={routeOf(scene)}
        stepStops={AGENT_STOPS}
        restStop={AT_SHEET}
        rest='stay'
        names={[AGENT]}
      />
    </>
  );
};

export const OwnedByTheProject = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: SCENES.wide.width, height: SCENES.wide.height, drawing: drawingOf(SCENES.wide) }}
    tall={{ width: SCENES.tall.width, height: SCENES.tall.height, drawing: drawingOf(SCENES.tall) }}
    isNarrated={false}
  />
);
