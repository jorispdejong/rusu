import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import type { Route } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { Flow, Track, flowPath } from '@/figure/drawings/flow';
import { Pool } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { type LineBox, lineBoxes, sheetHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { StepDim } from '@/figure/player/step-dim';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { Block } from '@/visual/pages/how-rusu-works/block';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Row, blockBox, chipBox } from '@/visual/pages/how-rusu-works/parts';
import { WorkChip, WorkGroup } from '@/visual/pages/how-rusu-works/work-group';

import { RULES_SCENES, type RulesScene } from './rules-scene';

const LABEL =
  'The rules this work needs. Agent a7f2 has found its part of the project, refunds in payments/, and is to write a test for it. It reads PROJECT.md, as every session does. Each line of PROJECT.md names the moment to read one convention: writing a test leads to testing.md, filing issues to issues.md, and releasing to release.md. The agent finds the one line its work fits, writing a test, and follows it to testing.md. issues.md and release.md fade, left unread.';

const SUMMARY = 'an agent reads PROJECT.md, finds the one moment its work fits, and reads only that convention';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'has found its part, refunds, and is to write a test for it' },
  { agent: 'a7f2', text: 'reads PROJECT.md, as every session does' },
  { text: 'each line of PROJECT.md names the moment to read one convention' },
  { agent: 'a7f2', text: 'finds the one line its work fits: writing a test' },
  { agent: 'a7f2', text: 'reads testing.md, and leaves the other conventions unread' },
];

const WORK_STEP = 1;
const MANUAL_STEP = 2;
const CONVENTIONS_STEP = 3;
const MOMENT_STEP = 4;
const READ_STEP = 5;

const AT_WORK = 0;
const AT_MANUAL = 1;
const AT_MOMENT = 2;
const AT_CONVENTION = 3;

const READER_STOPS = [AT_WORK, AT_MANUAL, AT_MANUAL, AT_MOMENT, AT_CONVENTION];
const READER = 'reader';
const READER_NAMES = ['a7f2', '3c9e', 'e41b'];

const MOMENTS = [
  { text: 'writing a test', file: 'testing.md' },
  { text: 'filing issues', file: 'issues.md' },
  { text: 'releasing', file: 'release.md' },
];

const FITS = 0;
const MANUAL_NAME = 'PROJECT.md';
const WORK_NAME = 'refunds';

const LINES: SheetLine[] = MOMENTS.map(moment => ({ text: moment.text, kind: 'link' }));

const OUTLINE_CORNER = 14;
const SHEET_CORNER = 20;
const LINE_CORNER = 11;
const BLOCK_CORNER = 10;
const CHIP_CORNER = 9;
const BLOCK_HALF = 18;

const lineCentre = (box: LineBox): number => box.y + box.height / 2;

const conventionRow = (scene: RulesScene, box: LineBox): Row => ({
  x: scene.conventions.x,
  y: lineCentre(box) - BLOCK_HALF,
  width: scene.conventions.width,
});

const wayOf = (scene: RulesScene, box: LineBox) => {
  const from = { x: scene.manual.x + scene.manual.width, y: lineCentre(box) };
  const to = { x: scene.conventions.x, y: lineCentre(box) };
  return { from, to, via: { x: (from.x + to.x) / 2, y: from.y } };
};

const readerRoute = (scene: RulesScene): Route => ({
  from: scene.reader.from,
  legs: [scene.reader.work, scene.reader.manual, scene.reader.moment, scene.reader.convention],
  exit: scene.reader.exit,
});

interface ConventionProps {
  scene: RulesScene;
  box: LineBox;
  file: string;
  order: number;
}

const Convention = ({ scene, box, file, order }: ConventionProps) => {
  const way = wayOf(scene, box);
  const row = conventionRow(scene, box);

  return (
    <>
      <Track
        d={flowPath(way.from, way.to, way.via)}
        owner='project'
        comets={1}
        isDashed
        delay={order * 120}
        steps={[CONVENTIONS_STEP]}
      />
      <Added step={CONVENTIONS_STEP} box={blockBox(row)} corner={BLOCK_CORNER}>
        <Block {...row} name={file} owner='project' delay={order * 120} steps={[CONVENTIONS_STEP]} />
      </Added>
    </>
  );
};

const drawingOf = (scene: RulesScene) => {
  const { work, outline, manual } = scene;
  const boxes = lineBoxes(manual, LINES);
  const fitting = boxes[FITS];
  const manualBox = { ...manual, height: sheetHeight(manual, LINES) };

  return (
    <>
      {scene.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <WorkGroup {...work.group} name='payments' delay={100} steps={[WORK_STEP]} />
      <WorkChip {...work.chip} name={WORK_NAME} delay={250} steps={[WORK_STEP]} />
      <Part steps={[WORK_STEP]}>
        <FigureText {...work.task} kind='note' anchor='middle' delay={400}>
          writes a test
        </FigureText>
      </Part>
      <Added step={MANUAL_STEP} box={outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...outline} owner='project' label='project' steps={[MANUAL_STEP]} />
        <Sheet {...manual} name={MANUAL_NAME} owner='project' lines={LINES} delay={150} steps={[MANUAL_STEP]} />
      </Added>
      {MOMENTS.map((moment, order) => {
        const box = boxes[order];
        if (!box) return null;
        const convention = <Convention scene={scene} box={box} file={moment.file} order={order} />;
        if (order === FITS) return <g key={moment.file}>{convention}</g>;
        return (
          <g key={moment.file}>
            <StepGate from={MOMENT_STEP}>
              <rect {...box} rx={LINE_CORNER} className='fill-surface' opacity='0.7' />
            </StepGate>
            <StepDim from={READ_STEP}>{convention}</StepDim>
          </g>
        );
      })}
      {fitting && <Flow {...wayOf(scene, fitting)} owner='project' delay={100} steps={[READ_STEP]} />}
      <OnArrival actor={READER} stop={AT_WORK}>
        <Flash {...chipBox(work.chip, WORK_NAME)} corner={CHIP_CORNER} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_MANUAL}>
        <ReadSweep {...manualBox} corner={SHEET_CORNER} />
      </OnArrival>
      {fitting && (
        <OnArrival actor={READER} stop={AT_MOMENT}>
          <Flash {...fitting} corner={LINE_CORNER} />
        </OnArrival>
      )}
      {fitting && (
        <OnArrival actor={READER} stop={AT_CONVENTION}>
          <ReadSweep {...blockBox(conventionRow(scene, fitting))} corner={BLOCK_CORNER} />
        </OnArrival>
      )}
      <Actor id={READER} route={readerRoute(scene)} stepStops={READER_STOPS} names={READER_NAMES} />
    </>
  );
};

export const TheRulesThisWorkNeeds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: RULES_SCENES.wide.width, height: RULES_SCENES.wide.height, drawing: drawingOf(RULES_SCENES.wide) }}
    tall={{ width: RULES_SCENES.tall.width, height: RULES_SCENES.tall.height, drawing: drawingOf(RULES_SCENES.tall) }}
    isNarrated={false}
  />
);
