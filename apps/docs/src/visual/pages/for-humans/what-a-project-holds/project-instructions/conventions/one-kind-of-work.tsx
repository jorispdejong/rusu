import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { FileCard } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { Pools } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { type LineBox, lineBoxes, sheetHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import { APPEAR, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { cardBox } from '@/visual/pages/for-humans/parts';

import { sheetBox } from './boxes';
import { ONE_KIND_SCENES, type OneKindScene } from './one-kind-scene';
import {
  ISSUES_RULES,
  ISSUES_STEP,
  LABEL,
  LINES_STEP,
  MANUAL_LINES,
  MOMENT_LINES,
  MOMENT_STEP,
  READ_STEP,
  STEPS,
  SUMMARY,
  TESTING_LINE,
  TESTING_RULES,
  TESTING_STEP,
  TOOL,
} from './one-kind-story';

const READER = 'reader';
const READER_NAMES = ['a7f2', 'e41b', '9b05'];
const AT_MOMENT = 0;
const AT_CONVENTION = 1;
const READER_STOPS = [ABSENT, ABSENT, ABSENT, AT_MOMENT, AT_CONVENTION];

const OUTLINE_CORNER = 14;
const TOOL_CORNER = 14;
const SHEET_CORNER = 20;
const RING = 4;
const RING_CORNER = 13;

interface MomentRingProps {
  box: LineBox;
}

const MomentRing = ({ box }: MomentRingProps) => (
  <g className={APPEAR} style={at(200)}>
    <rect
      x={box.x - RING}
      y={box.y - RING}
      width={box.width + RING * 2}
      height={box.height + RING * 2}
      rx={RING_CORNER}
      strokeWidth='1.6'
      className='fill-coral/[0.06] stroke-coral'
    />
  </g>
);

const drawingOf = (scene: OneKindScene) => {
  const testingLine = lineBoxes(scene.manual, MANUAL_LINES)[TESTING_LINE]!;
  const testingBox = sheetBox(scene.testing, TESTING_RULES);
  const momentHeight = sheetHeight(scene.moment, MOMENT_LINES);

  return (
    <>
      <Pools pools={scene.pools} />
      <Sheet
        {...scene.manual}
        name='PROJECT.md'
        owner='project'
        lines={MANUAL_LINES}
        delay={100}
        steps={[LINES_STEP, MOMENT_STEP]}
      />
      <Part steps={[MOMENT_STEP, READ_STEP]}>
        <MomentRing box={testingLine} />
      </Part>
      <Added step={TESTING_STEP} box={scene.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...scene.outline} owner='project' label='conventions' delay={100} steps={[TESTING_STEP]} />
      </Added>
      <Flow {...scene.links[0]!} owner='project' delay={300} steps={[TESTING_STEP]} />
      <Sheet
        {...scene.testing}
        name='testing.md'
        owner='project'
        lines={TESTING_RULES}
        delay={400}
        steps={[TESTING_STEP, READ_STEP]}
      />
      {scene.links[1] && <Flow {...scene.links[1]} owner='project' delay={300} steps={[ISSUES_STEP]} />}
      <Sheet
        {...scene.issues}
        name='issues.md'
        owner='project'
        lines={ISSUES_RULES}
        delay={400}
        steps={[ISSUES_STEP]}
      />
      <Place {...scene.outside} name='outside' isOutside delay={600} steps={[ISSUES_STEP]} />
      <Added step={ISSUES_STEP} box={cardBox(scene.tool, TOOL)} corner={TOOL_CORNER}>
        <FileCard {...scene.tool} name={TOOL} owner='outside' delay={800} steps={[ISSUES_STEP]} />
      </Added>
      <Flow {...scene.toTool} owner='project' delay={1000} steps={[ISSUES_STEP]} />
      <Sheet
        {...scene.moment}
        height={momentHeight}
        caps='about to'
        owner='agent'
        lines={MOMENT_LINES}
        steps={[MOMENT_STEP, READ_STEP]}
      />
      <OnArrival actor={READER} stop={AT_MOMENT}>
        <Flash {...testingLine} corner={RING_CORNER} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_CONVENTION}>
        <ReadSweep {...testingBox} corner={SHEET_CORNER} />
      </OnArrival>
      <Actor id={READER} route={scene.reader} stepStops={READER_STOPS} names={READER_NAMES} />
    </>
  );
};

export const OneKindOfWork = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: ONE_KIND_SCENES.wide.width,
      height: ONE_KIND_SCENES.wide.height,
      drawing: drawingOf(ONE_KIND_SCENES.wide),
    }}
    tall={{
      width: ONE_KIND_SCENES.tall.width,
      height: ONE_KIND_SCENES.tall.height,
      drawing: drawingOf(ONE_KIND_SCENES.tall),
    }}
    isNarrated={false}
  />
);
