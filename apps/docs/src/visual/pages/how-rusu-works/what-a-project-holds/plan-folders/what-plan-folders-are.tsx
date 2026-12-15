import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { textWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { RestCycle } from '@/figure/player/rest-loop';
import { Added } from '@/visual/pages/how-rusu-works/added';

import {
  CardRing,
  ExampleCode,
  LEAVES,
  OpenPlan,
  type OverviewLayout,
  PLAN_ORDER,
  PairRing,
  TALL,
  WIDE,
  partCorner,
  partOf,
} from './example-picture';
import { FrameGround, Link, TreeCapsules, TreeEdges } from './project-picture';

const LABEL =
  'What the plan folders are. One project holds everything: at the right its code, website/ with sign-in and account, and payments/ with refunds; at the left, beside it, the plan folders. Each part answers one need. A place to plan: the plan folders hold one plan file, sign-in.md. A cold agent continues: sign-in.md opens into a card at the left of the tree, and the two light up together; the card shows the frame every plan has, What & why, users sign in by email; Approach, one form, then links; Where it stands, form done, links next. Several agents need structure: the rest of the tree appears, the root README.md, the folder website/ with sign-in.md and account.md, and the folder payments/ with refunds.md, each plan on the row of the part of the project it holds. Kept in sync with the code: a line links each plan file to its code.';

const SUMMARY = 'the plan folders inside the project, each plan beside the part it holds and linked to its code';

const STEPS: FigureStep[] = [
  { text: 'a place to plan: a plan file in the plan folders, inside the project' },
  { text: 'a cold agent continues: every plan has the same frame' },
  { text: 'several agents need structure: the plans form a tree, beside the parts they hold' },
  { text: 'kept in sync: each plan file is linked to its code' },
];

const PLACE = 1;
const FRAME = 2;
const TREE = 3;
const LINKS = 4;
const REST_TURN_MS = 2400;
const NEED_SIZE = 14;
const NEED_INSET_X = 24;
const NEED_INSET_Y = 34;

const NEEDS = [
  { name: 'a place to plan', step: PLACE },
  { name: 'a cold agent continues', step: FRAME },
  { name: 'several agents need structure', step: TREE },
  { name: 'kept in sync with the code', step: LINKS },
];

interface NeedNamesProps {
  layout: OverviewLayout;
}

const NeedNames = ({ layout }: NeedNamesProps) => {
  const right = layout.project.x + layout.project.width - NEED_INSET_X;
  const baseline = layout.project.y + NEED_INSET_Y;

  return (
    <>
      {NEEDS.map(need => {
        const width = textWidth(need.name, NEED_SIZE);
        const box = { x: right - width - 6, y: baseline - 17, width: width + 12, height: 24 };

        return (
          <Part key={need.name} steps={[need.step]} until={need.step + 1}>
            <Added step={need.step} box={box} corner={8}>
              <FigureText x={right} y={baseline} kind='note' anchor='end'>
                {need.name}
              </FigureText>
            </Added>
          </Part>
        );
      })}
    </>
  );
};

const drawingOf = (layout: OverviewLayout) => {
  const rows = PLAN_ORDER.map(id => layout.rows[id]);
  const others = rows.filter(row => row.id !== 'signIn');
  const children = rows.filter(row => row.parent);

  return (
    <>
      <FrameGround frame={layout} steps={[PLACE]} />
      <NeedNames layout={layout} />
      <Part steps={[PLACE]}>
        <ExampleCode layout={layout} />
      </Part>
      <Part steps={[TREE]}>
        <TreeEdges rows={children} all={rows} columns={layout.columns} delay={200} />
      </Part>
      <Part steps={[PLACE]}>
        <TreeCapsules rows={[layout.rows.signIn]} columns={layout.columns} delay={500} />
      </Part>
      <Part steps={[FRAME]}>
        <Added step={FRAME} box={layout.card} corner={20}>
          <OpenPlan layout={layout} />
        </Added>
      </Part>
      <Part steps={[FRAME]} until={TREE}>
        <CardRing layout={layout} />
      </Part>
      <Part steps={[TREE]}>
        <TreeCapsules rows={others} columns={layout.columns} delay={300} />
      </Part>
      {LEAVES.map((leaf, index) => (
        <Link key={leaf} columns={layout.columns} row={layout.rows[leaf]} delay={300 + index * 250} steps={[LINKS]} />
      ))}
      <RestCycle
        everyMs={REST_TURN_MS}
        items={[
          ...PLAN_ORDER.map(id => (
            <PairRing key={id} layout={layout} plan={id} part={partOf(layout, id)} corner={partCorner(id)} />
          )),
          <CardRing key='card' layout={layout} />,
        ]}
      />
    </>
  );
};

export const WhatPlanFoldersAre = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
