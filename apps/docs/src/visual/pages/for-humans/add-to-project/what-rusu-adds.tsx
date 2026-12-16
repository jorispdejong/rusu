import { ReadSweep } from '@/figure/drawings/effects';
import { Place } from '@/figure/drawings/place';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Owner } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { RestCycle } from '@/figure/player/rest-loop';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { type OutlineOwner, OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Box, type Row, openPlan } from '@/visual/pages/for-humans/parts';

const LABEL =
  'What Rusu adds. It starts with an empty project. The project gets four components, stacked from the bottom up. The engine is the same in every project, with the front door, the manuals, the git hook, the prompts and the record. The project instructions say how this project wants its work done, with PROJECT.md, the conventions and the runbook that sets up a fresh clone. The user instructions, USER.md, are for one user and kept out of git. The plan folders start as one root plan with nothing under it.';

const SUMMARY = 'a project gets four components';

const STEPS: FigureStep[] = [
  { text: 'a project, without Rusu' },
  { text: 'the engine, the same in every project' },
  { text: 'the project instructions, how this project wants its work done' },
  { text: 'the user instructions, for one user and kept out of git' },
  { text: 'the plan folders, one root plan with nothing under it yet' },
];

const PROJECT_STEP = 1;
const REST_EVERY_MS = 2200;
const BAND_CORNER = 14;

type BandId = 'engine' | 'project' | 'user' | 'plans';

type Band = {
  id: BandId;
  step: number;
  label: string;
  outline: OutlineOwner;
  note: string;
  blocks: { name: string; kind: 'file' | 'thing'; owner: Owner }[];
};

const BANDS: Band[] = [
  {
    id: 'engine',
    step: 2,
    label: 'Rusu engine',
    outline: 'engine',
    note: 'the same in every project',
    blocks: [
      { name: 'front door', kind: 'thing', owner: 'engine' },
      { name: 'manuals', kind: 'thing', owner: 'engine' },
      { name: 'git hook', kind: 'thing', owner: 'engine' },
      { name: 'prompts', kind: 'thing', owner: 'engine' },
      { name: 'record', kind: 'thing', owner: 'engine' },
    ],
  },
  {
    id: 'project',
    step: 3,
    label: 'project instructions',
    outline: 'project',
    note: 'how this project wants its work done',
    blocks: [
      { name: 'PROJECT.md', kind: 'file', owner: 'project' },
      { name: 'conventions', kind: 'thing', owner: 'project' },
      { name: 'runbook', kind: 'thing', owner: 'project' },
    ],
  },
  {
    id: 'user',
    step: 4,
    label: 'user instructions',
    outline: 'user',
    note: 'for one user, kept out of git',
    blocks: [{ name: 'USER.md', kind: 'file', owner: 'user' }],
  },
  {
    id: 'plans',
    step: 5,
    label: 'plan folders',
    outline: 'plans',
    note: 'one root plan, nothing under it yet',
    blocks: [],
  },
];

type BandLayout = { box: Box; blocks: Row[]; note: Point };

type Layout = {
  width: number;
  height: number;
  project: Box;
  bands: Record<BandId, BandLayout>;
  root: Point;
  pools: PoolSpot[];
};

const WIDE: Layout = {
  width: 940,
  height: 400,
  project: { x: 20, y: 14, width: 900, height: 372 },
  bands: {
    plans: { box: { x: 44, y: 72, width: 560, height: 58 }, blocks: [], note: { x: 632, y: 106 } },
    user: {
      box: { x: 44, y: 152, width: 560, height: 58 },
      blocks: [{ x: 54, y: 163, width: 540 }],
      note: { x: 632, y: 186 },
    },
    project: {
      box: { x: 44, y: 232, width: 560, height: 58 },
      blocks: [
        { x: 54, y: 243, width: 173 },
        { x: 237, y: 243, width: 173 },
        { x: 420, y: 243, width: 174 },
      ],
      note: { x: 632, y: 266 },
    },
    engine: {
      box: { x: 44, y: 312, width: 560, height: 58 },
      blocks: [
        { x: 54, y: 323, width: 100 },
        { x: 164, y: 323, width: 100 },
        { x: 274, y: 323, width: 100 },
        { x: 384, y: 323, width: 100 },
        { x: 494, y: 323, width: 100 },
      ],
      note: { x: 632, y: 346 },
    },
  },
  root: { x: 324, y: 86 },
  pools: [
    { at: { x: 320, y: 200 }, r: 280, colour: 'mint' },
    { at: { x: 760, y: 240 }, r: 220, colour: 'cyan' },
    { at: { x: 240, y: 360 }, r: 160, colour: 'blue' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 606,
  project: { x: 6, y: 6, width: 348, height: 594 },
  bands: {
    plans: { box: { x: 20, y: 66, width: 320, height: 58 }, blocks: [], note: { x: 38, y: 146 } },
    user: {
      box: { x: 20, y: 178, width: 320, height: 58 },
      blocks: [{ x: 30, y: 189, width: 300 }],
      note: { x: 38, y: 258 },
    },
    project: {
      box: { x: 20, y: 290, width: 320, height: 104 },
      blocks: [
        { x: 30, y: 303, width: 145 },
        { x: 185, y: 303, width: 145 },
        { x: 30, y: 347, width: 300 },
      ],
      note: { x: 38, y: 416 },
    },
    engine: {
      box: { x: 20, y: 448, width: 320, height: 104 },
      blocks: [
        { x: 30, y: 461, width: 96 },
        { x: 132, y: 461, width: 96 },
        { x: 234, y: 461, width: 96 },
        { x: 30, y: 505, width: 145 },
        { x: 185, y: 505, width: 145 },
      ],
      note: { x: 38, y: 574 },
    },
  },
  root: { x: 180, y: 80 },
  pools: [
    { at: { x: 180, y: 260 }, r: 280, colour: 'mint' },
    { at: { x: 180, y: 506 }, r: 200, colour: 'cyan' },
    { at: { x: 180, y: 556 }, r: 150, colour: 'blue' },
  ],
};

const Component = ({ band, layout }: { band: Band; layout: BandLayout }) => (
  <Added step={band.step} box={layout.box} corner={BAND_CORNER}>
    <OwnerOutline {...layout.box} owner={band.outline} label={band.label} delay={150} steps={[band.step]} />
    {band.blocks.map(({ name, kind, owner }, index) => (
      <Block
        key={name}
        {...layout.blocks[index]!}
        name={name}
        nameKind={kind}
        owner={owner}
        delay={300 + index * 120}
        steps={[band.step]}
      />
    ))}
    <Part steps={[band.step]}>
      <FigureText {...layout.note} kind='note' delay={500}>
        {band.note}
      </FigureText>
    </Part>
  </Added>
);

const drawingOf = (layout: Layout) => (
  <>
    <Pools pools={layout.pools} />
    <Place {...layout.project} name='project' delay={100} steps={[PROJECT_STEP]} />
    {BANDS.map(band => (
      <Component key={band.id} band={band} layout={layout.bands[band.id]} />
    ))}
    <PlanTree plans={[openPlan('root', 'README', layout.root)]} delay={350} steps={[BANDS.at(-1)!.step]} />
    <RestCycle
      everyMs={REST_EVERY_MS}
      items={BANDS.map(band => (
        <ReadSweep key={band.id} {...layout.bands[band.id].box} corner={BAND_CORNER} delay={300} />
      ))}
    />
  </>
);

export const WhatRusuAdds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
