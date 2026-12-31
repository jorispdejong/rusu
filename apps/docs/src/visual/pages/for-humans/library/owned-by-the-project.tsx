import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { ReadSweep, WriteMark } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { LINE_CORNER, SHEET_CORNER, lineBoxes, sheetBox } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { RestRepeat } from '@/figure/player/rest-loop';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';

import { templateFile } from './library-picture';
import { OWNED_SCENES, type OwnedScene, routeOf } from './owned-scene';
import { ALL_STEPS, CHANGE_STEP, FITTED_LINE, LABEL, OWN_LINES, STEPS, SUMMARY, TEMPLATE_LINES } from './owned-story';
import { OWNED } from './scene';

const AGENT = 'e41b';
const AT_SHEET = 0;
const AGENT_STOPS = [ABSENT, AT_SHEET, AT_SHEET];

const CHECK_INSET = 17;
const CHECK_DROP = 16;
const REST_READ_MS = 5600;

const drawingOf = (scene: OwnedScene) => {
  const fitted = lineBoxes(scene.own, OWN_LINES)[FITTED_LINE]!;
  const templateBox = sheetBox(scene.template, TEMPLATE_LINES);
  const ownBox = sheetBox(scene.own, OWN_LINES);
  const name = templateFile(OWNED);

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
          corner={LINE_CORNER}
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
    wide={{ width: OWNED_SCENES.wide.width, height: OWNED_SCENES.wide.height, drawing: drawingOf(OWNED_SCENES.wide) }}
    tall={{ width: OWNED_SCENES.tall.width, height: OWNED_SCENES.tall.height, drawing: drawingOf(OWNED_SCENES.tall) }}
    isNarrated={false}
  />
);
