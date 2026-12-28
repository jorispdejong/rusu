import { Rewrite } from '@/figure/acts/rewrite';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Choice } from '@/figure/drawings/choice';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { FileCard } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { Pools } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { type SheetSpot, lineBoxes, textInset } from '@/figure/drawings/sheet-layout';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepDim } from '@/figure/player/step-dim';
import { StepGate } from '@/figure/player/step-gate';
import { stepsFrom } from '@/figure/player/step-sequence';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';

import { sheetBox } from './boxes';
import { OWNED_SCENES, type OwnedScene } from './owned-scene';
import {
  CONTAINER,
  EDIT_STEP,
  FRESH,
  HOLDS_STEP,
  ISSUES_RULES,
  LABEL,
  LAST_STEP,
  LEFT_STEP,
  MANUAL_LINES,
  NO_STEP,
  OPEN_RULE,
  SEEDED,
  STEPS,
  SUMMARY,
  TEMPLATE,
  TEMPLATE_STEP,
  TOOL,
  YES_STEP,
} from './owned-story';

const EDITOR = 'editor';
const REMOVER = 'remover';
const AT_TESTING = 0;
const AT_ASKING = 1;
const AT_ANSWER = 0;
const EDITOR_STOPS = [ABSENT, AT_TESTING, AT_TESTING, AT_TESTING, AT_ASKING, AT_ASKING];
const REMOVER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, AT_ANSWER];

const SHEET_CORNER = 20;
const RULE_BASELINE = 21;
const RULE_SIZE = 14;

interface RuleTextProps {
  at: Point;
  text: string;
}

const RuleText = ({ at, text }: RuleTextProps) => (
  <text x={at.x} y={at.y} className='fill-ink/85 font-text font-medium' style={{ fontSize: RULE_SIZE }}>
    {text}
  </text>
);

interface ChangingRuleProps {
  spot: SheetSpot;
  step: number;
  after: string;
}

const ChangingRule = ({ spot, step, after }: ChangingRuleProps) => {
  const box = lineBoxes(spot, OPEN_RULE)[0]!;
  const at = { x: box.x + textInset('rule'), y: box.y + RULE_BASELINE };
  return (
    <StepGate from={step} otherwise={<RuleText at={at} text={FRESH} />}>
      <Part steps={stepsFrom(step, LAST_STEP)}>
        <Rewrite {...at} before={FRESH} after={after} size={RULE_SIZE} look='text' delay={200} />
      </Part>
    </StepGate>
  );
};

const drawingOf = (scene: OwnedScene) => {
  const testingBox = sheetBox(scene.testing, OPEN_RULE);
  const issuesBox = sheetBox(scene.issues, ISSUES_RULES);

  return (
    <>
      <Pools pools={scene.pools} />
      <StepDim from={YES_STEP}>
        {scene.links[1] && <Flow {...scene.links[1]} owner='project' delay={300} steps={[HOLDS_STEP]} />}
      </StepDim>
      <Sheet
        {...scene.manual}
        name='PROJECT.md'
        owner='project'
        lines={MANUAL_LINES}
        delay={100}
        steps={[HOLDS_STEP, YES_STEP]}
      />
      {scene.links[0] && <Flow {...scene.links[0]} owner='project' delay={300} steps={[HOLDS_STEP]} />}
      <Place {...scene.library} name='the library' isOutside delay={100} steps={[HOLDS_STEP, TEMPLATE_STEP]} />
      <Sheet
        {...scene.template}
        name={TEMPLATE}
        owner='outside'
        lines={OPEN_RULE}
        delay={200}
        steps={[HOLDS_STEP, EDIT_STEP, TEMPLATE_STEP]}
      >
        <ChangingRule spot={scene.template} step={TEMPLATE_STEP} after={CONTAINER} />
      </Sheet>
      <Flow {...scene.taken} owner='outside' delay={400} steps={[HOLDS_STEP]} />
      <OwnerOutline {...scene.outline} owner='project' label='conventions' delay={100} />
      <Sheet
        {...scene.testing}
        name='testing.md'
        owner='project'
        lines={OPEN_RULE}
        delay={300}
        steps={[HOLDS_STEP, EDIT_STEP, TEMPLATE_STEP]}
      >
        <ChangingRule spot={scene.testing} step={EDIT_STEP} after={SEEDED} />
      </Sheet>
      <StepDim from={YES_STEP}>
        <Sheet
          {...scene.issues}
          name='issues.md'
          owner='project'
          lines={ISSUES_RULES}
          delay={400}
          steps={[HOLDS_STEP, LEFT_STEP, NO_STEP, YES_STEP]}
        />
        <Flow {...scene.toTool} owner='project' delay={600} steps={[HOLDS_STEP, LEFT_STEP]} />
      </StepDim>
      <Place {...scene.outside} name='outside' isOutside delay={500} steps={[HOLDS_STEP, LEFT_STEP]} />
      <StepGate from={LEFT_STEP} otherwise={<FileCard {...scene.tool} name={TOOL} owner='outside' delay={700} />}>
        <FileCard {...scene.tool} name={TOOL} owner='outside' state='struck' />
      </StepGate>
      <User {...scene.user} delay={100} steps={[NO_STEP, YES_STEP]} />
      <Part until={YES_STEP}>
        <Choice {...scene.choice} answer='no' delay={500} steps={[NO_STEP]} />
      </Part>
      <Choice {...scene.choice} delay={500} steps={[YES_STEP]} />
      <OnArrival actor={EDITOR} stop={AT_TESTING}>
        <Flash {...testingBox} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor={EDITOR} stop={AT_ASKING}>
        <ReadSweep {...issuesBox} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor={REMOVER} stop={AT_ANSWER}>
        <Flash {...issuesBox} corner={SHEET_CORNER} />
      </OnArrival>
      <Actor
        id={EDITOR}
        route={scene.editor}
        stepStops={EDITOR_STOPS}
        rest='stay'
        restStop={AT_ASKING}
        names={['e41b']}
      />
      <Actor
        id={REMOVER}
        route={scene.remover}
        stepStops={REMOVER_STOPS}
        rest='stay'
        restStop={AT_ANSWER}
        names={['9b05']}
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
