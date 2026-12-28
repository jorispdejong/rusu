import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Pools } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { type LineBox, lineBoxes, sheetHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { blockBox } from '@/visual/pages/for-humans/parts';

import { PROJECT_MD_SCENES, type ProjectMdScene, rootPlanAt } from './project-md-scene';
import {
  CHECKS_HEADING,
  CHECKS_STEP,
  CONVENTIONS_HEADING,
  CONVENTIONS_STEP,
  ENGINE_STEP,
  LABEL,
  LINES,
  OPENING_STEP,
  OWN_HEADING,
  OWN_STEP,
  RUNBOOK_STEP,
  STEPS,
  SUMMARY,
} from './project-md-story';

const READER = 'reader';
const READER_NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];
const AT_SHEET = 0;
const READER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, AT_SHEET];

const RUNBOOK = 'SET_UP_THIS_PROJECT.md';
const CONVENTIONS = ['testing.md', 'issues.md'];
const ENGINE_PARTS = ['recursive planning', 'self-maintenance'];

const OUTLINE_CORNER = 14;
const BLOCK_CORNER = 10;
const SHEET_CORNER = 20;
const HEADING_NOTE_INSET = 30;
const HEADING_BASELINE = 16;

interface HeadingNoteProps {
  sheet: Box;
  line: LineBox;
  step: number;
  isEngine?: boolean;
  children: string;
}

const HeadingNote = ({ sheet, line, step, isEngine = false, children }: HeadingNoteProps) => (
  <Part steps={[step]}>
    <FigureText
      x={sheet.x + sheet.width - HEADING_NOTE_INSET}
      y={line.y + HEADING_BASELINE}
      kind='note'
      anchor='end'
      className={isEngine ? 'fill-blue' : undefined}
      delay={300}
    >
      {children}
    </FigureText>
  </Part>
);

const drawingOf = (scene: ProjectMdScene) => {
  const { engine, plans, runbook, conventions } = scene;
  const boxes = lineBoxes(scene.sheet, LINES);
  const sheet = { ...scene.sheet, height: sheetHeight(scene.sheet, LINES) };
  const rootPlan = rootPlanAt(plans.root);

  return (
    <>
      <Pools pools={scene.pools} />
      <OwnerOutline {...engine.outline} owner='engine' label='Rusu engine' steps={[ENGINE_STEP]} />
      {ENGINE_PARTS.map((name, index) => (
        <Block
          key={name}
          {...engine.rows[index]!}
          name={name}
          nameKind='thing'
          owner='engine'
          delay={150 + index * 150}
          steps={[ENGINE_STEP]}
        />
      ))}
      <Part steps={[ENGINE_STEP]}>
        <FigureText {...engine.note} kind='note' delay={450}>
          the same in every project
        </FigureText>
        <FigureText {...scene.committed} kind='note' delay={700}>
          committed, for every user
        </FigureText>
      </Part>
      <Sheet {...scene.sheet} name='PROJECT.md' owner='project' note='every session' lines={LINES} hasGlow />
      <HeadingNote sheet={sheet} line={boxes[OWN_HEADING]!} step={OWN_STEP}>
        the project’s own
      </HeadingNote>
      <HeadingNote sheet={sheet} line={boxes[CHECKS_HEADING]!} step={CHECKS_STEP} isEngine>
        named by the engine
      </HeadingNote>
      <HeadingNote sheet={sheet} line={boxes[CONVENTIONS_HEADING]!} step={CONVENTIONS_STEP} isEngine>
        named by the engine
      </HeadingNote>
      <Added step={OPENING_STEP} box={plans.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...plans.outline} owner='project' label='plan folders' delay={200} steps={[OPENING_STEP]} />
        <PlanTree plans={[rootPlan]} delay={350} steps={[OPENING_STEP]} />
      </Added>
      <Flow {...plans.link} owner='project' delay={700} steps={[OPENING_STEP]} />
      <Added step={RUNBOOK_STEP} box={blockBox(runbook.row)} corner={BLOCK_CORNER}>
        <Block {...runbook.row} name={RUNBOOK} owner='project' delay={200} steps={[RUNBOOK_STEP]} />
      </Added>
      <Flow {...runbook.link} owner='project' delay={500} steps={[RUNBOOK_STEP]} />
      <Part steps={[RUNBOOK_STEP]}>
        <FigureText {...runbook.note} kind='note' delay={700}>
          sets up a fresh clone
        </FigureText>
      </Part>
      <Added step={CONVENTIONS_STEP} box={conventions.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline
          {...conventions.outline}
          owner='project'
          label='conventions'
          delay={300}
          steps={[CONVENTIONS_STEP]}
        />
        {CONVENTIONS.map((name, index) => (
          <Block
            key={name}
            {...conventions.rows[index]!}
            name={name}
            owner='project'
            delay={500 + index * 200}
            steps={[CONVENTIONS_STEP]}
          />
        ))}
      </Added>
      {conventions.links.map((link, index) => (
        <Flow key={index} {...link} owner='project' width={1.6} delay={900 + index * 200} steps={[CONVENTIONS_STEP]} />
      ))}
      <OnArrival actor={READER} stop={AT_SHEET}>
        <ReadSweep {...sheet} corner={SHEET_CORNER} />
      </OnArrival>
      <Actor id={READER} route={scene.reader} stepStops={READER_STOPS} names={READER_NAMES} />
    </>
  );
};

export const ProjectMdHolds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: PROJECT_MD_SCENES.wide.width,
      height: PROJECT_MD_SCENES.wide.height,
      drawing: drawingOf(PROJECT_MD_SCENES.wide),
    }}
    tall={{
      width: PROJECT_MD_SCENES.tall.width,
      height: PROJECT_MD_SCENES.tall.height,
      drawing: drawingOf(PROJECT_MD_SCENES.tall),
    }}
    isNarrated={false}
  />
);
