import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Leg } from '@/figure/agent/route';
import { ReadSweep } from '@/figure/drawings/effects';
import { FileCard, fileWidth } from '@/figure/drawings/file-card';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { RestCycle } from '@/figure/player/rest-loop';
import { StepDim } from '@/figure/player/step-dim';
import type { ExamplePlanId } from '@/visual/pages/for-humans/example';
import { standBy } from '@/visual/pages/for-humans/parts';
import {
  ExampleCode,
  type ExampleLayout,
  LEAVES,
  PATH_TALL,
  PATH_WIDE,
  PLAN_ORDER,
  PairRing,
  capsuleOf,
  chipOf,
  partCorner,
  partOf,
} from '@/visual/pages/for-humans/what-a-project-holds/plan-folders/example-picture';
import {
  FrameGround,
  Link,
  TreeCapsules,
  TreeEdges,
} from '@/visual/pages/for-humans/what-a-project-holds/plan-folders/project-picture';
import { CAPSULE_CORNER } from '@/visual/pages/for-humans/what-a-project-holds/plan-folders/scope-ring';

const LABEL =
  'One path down. The same project holds its code and, beside it, the plan folders. A request, a change to refunds, waits in its top row. Agent a7f2 comes with it and knows nothing. It reads the root README.md, and the whole of the code lights up with it. It reads payments/, and only payments/ lights up, while the plans off the path fade, left unread: website/, sign-in.md and account.md. It reads refunds.md, and only refunds lights up. Then it follows the line to the code of refunds. Each level is narrower and more precise.';

const SUMMARY = 'an agent reads one path down to the code it needs, each level narrower, and leaves the rest unread';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'is asked about refunds, knows nothing, and reads the root: the whole project' },
  { agent: 'a7f2', text: 'reads payments/: one area, and leaves the rest unread' },
  { agent: 'a7f2', text: 'reads refunds.md: one piece' },
  { agent: 'a7f2', text: 'follows the line to the code of refunds' },
];

const PATH: ExamplePlanId[] = ['root', 'payments', 'refunds'];
const FADED_FROM = 2;
const REST_TURN_MS = 2400;
const READER = 'reader';
const READER_NAMES = ['a7f2'];
const READER_STOPS = [0, 1, 2, 3];
const REQUEST = 'a change to refunds';
const REQUEST_INSET = 16;
const REQUEST_DROP = 8;
const CARD_MIDDLE = 22;
const CARD_SIDE = 16;

type Level = { step: number; plan?: ExamplePlanId; part: Box; corner: number };

const levelsOf = (layout: ExampleLayout): Level[] => [
  ...PATH.map((id, index) => ({ step: index + 1, plan: id, part: partOf(layout, id), corner: partCorner(id) })),
  { step: PATH.length + 1, part: chipOf(layout, 'refunds'), corner: partCorner('refunds') },
];

const legsOf = (layout: ExampleLayout): Leg[] => [
  ...PATH.map(id => ({ to: standBy(capsuleOf(layout, id)), tag: 'above' as const })),
  { to: standBy(chipOf(layout, 'refunds')), tag: 'above' as const },
];

const requestOf = (layout: ExampleLayout): Point => ({
  x: layout.project.x + layout.project.width - REQUEST_INSET - fileWidth(REQUEST),
  y: layout.project.y + REQUEST_DROP,
});

const drawingOf = (layout: ExampleLayout) => {
  const rows = PLAN_ORDER.map(id => layout.rows[id]);
  const isOff = (id: string) => !PATH.some(on => on === id);
  const onPath = rows.filter(row => !isOff(row.id));
  const offPath = rows.filter(row => isOff(row.id));
  const levels = levelsOf(layout);
  const legs = legsOf(layout);
  const request = requestOf(layout);

  return (
    <>
      <FrameGround frame={layout} />
      <FileCard {...request} name={REQUEST} owner='outside' delay={200} />
      <ExampleCode layout={layout} />
      <TreeEdges rows={onPath.filter(row => row.parent)} all={rows} columns={layout.columns} />
      <TreeCapsules rows={onPath} columns={layout.columns} />
      <Link columns={layout.columns} row={layout.rows.refunds} />
      <StepDim from={FADED_FROM}>
        <TreeEdges rows={offPath} all={rows} columns={layout.columns} />
        <TreeCapsules rows={offPath} columns={layout.columns} />
        {LEAVES.filter(isOff).map(leaf => (
          <Link key={leaf} columns={layout.columns} row={layout.rows[leaf]} />
        ))}
      </StepDim>
      {PATH.map((id, index) => (
        <OnArrival key={id} actor={READER} stop={index}>
          <ReadSweep {...capsuleOf(layout, id)} corner={CAPSULE_CORNER} />
        </OnArrival>
      ))}
      {levels.map(level => (
        <Part key={level.step} steps={[level.step]} until={level.step + 1}>
          <PairRing layout={layout} plan={level.plan} part={level.part} corner={level.corner} />
        </Part>
      ))}
      <RestCycle
        everyMs={REST_TURN_MS}
        items={levels.map(level => (
          <PairRing key={level.step} layout={layout} plan={level.plan} part={level.part} corner={level.corner} />
        ))}
      />
      <Actor
        id={READER}
        route={{
          from: { x: request.x - CARD_SIDE, y: request.y + CARD_MIDDLE },
          legs,
        }}
        stepStops={READER_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={READER_NAMES}
      />
    </>
  );
};

export const OnePathDown = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: PATH_WIDE.width, height: PATH_WIDE.height, drawing: drawingOf(PATH_WIDE) }}
    tall={{ width: PATH_TALL.width, height: PATH_TALL.height, drawing: drawingOf(PATH_TALL) }}
    isNarrated={false}
  />
);
