import { CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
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
  'What an install adds. It starts with an empty project on a machine. First the machine gets the rusu command, one for all the projects on it. Then the project gets four components, stacked from the bottom up. The engine is the same in every project, with the front door, the manuals, the hooks, the prompts and the record. The project instructions say how this project wants its work done, with PROJECT.md and the conventions. The user instructions, USER.md, are for one user and kept out of git. The plan folders start as one root plan with nothing under it.';

const SUMMARY = 'a machine gets the rusu command, and a project gets four components';

const STEPS: FigureStep[] = [
  { text: 'a project, without Rusu' },
  { text: 'the machine gets the rusu command, one for all its projects' },
  { text: 'the engine, the same in every project' },
  { text: 'the project instructions, how this project wants its work done' },
  { text: 'the user instructions, for one user and kept out of git' },
  { text: 'the plan folders, one root plan with nothing under it yet' },
];

const PROJECT_STEP = 1;
const MACHINE_STEP = 2;
const REST_EVERY_MS = 2200;
const BAND_CORNER = 14;
const COMMAND = 'rusu';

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
    step: 3,
    label: 'Rusu engine',
    outline: 'engine',
    note: 'the same in every project',
    blocks: [
      { name: 'front door', kind: 'thing', owner: 'engine' },
      { name: 'manuals', kind: 'thing', owner: 'engine' },
      { name: 'hooks', kind: 'thing', owner: 'engine' },
      { name: 'prompts', kind: 'thing', owner: 'engine' },
      { name: 'record', kind: 'thing', owner: 'engine' },
    ],
  },
  {
    id: 'project',
    step: 4,
    label: 'project instructions',
    outline: 'project',
    note: 'how this project wants its work done',
    blocks: [
      { name: 'PROJECT.md', kind: 'file', owner: 'project' },
      { name: 'conventions', kind: 'thing', owner: 'project' },
    ],
  },
  {
    id: 'user',
    step: 5,
    label: 'user instructions',
    outline: 'user',
    note: 'for one user, kept out of git',
    blocks: [{ name: 'USER.md', kind: 'file', owner: 'user' }],
  },
  {
    id: 'plans',
    step: 6,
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
  machine: { place: Box; chip: Point; note: Point };
  pools: PoolSpot[];
};

const WIDE: Layout = {
  width: 940,
  height: 480,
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
        { x: 54, y: 243, width: 265 },
        { x: 329, y: 243, width: 265 },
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
  machine: {
    place: { x: 20, y: 402, width: 900, height: 62 },
    chip: { x: 180, y: 411 },
    note: { x: 632, y: 436 },
  },
  pools: [
    { at: { x: 320, y: 200 }, r: 280, colour: 'mint' },
    { at: { x: 760, y: 240 }, r: 220, colour: 'cyan' },
    { at: { x: 240, y: 440 }, r: 160, colour: 'blue' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 686,
  project: { x: 6, y: 6, width: 348, height: 548 },
  bands: {
    plans: { box: { x: 20, y: 66, width: 320, height: 58 }, blocks: [], note: { x: 38, y: 146 } },
    user: {
      box: { x: 20, y: 178, width: 320, height: 58 },
      blocks: [{ x: 30, y: 189, width: 300 }],
      note: { x: 38, y: 258 },
    },
    project: {
      box: { x: 20, y: 290, width: 320, height: 58 },
      blocks: [
        { x: 30, y: 301, width: 145 },
        { x: 185, y: 301, width: 145 },
      ],
      note: { x: 38, y: 370 },
    },
    engine: {
      box: { x: 20, y: 402, width: 320, height: 104 },
      blocks: [
        { x: 30, y: 415, width: 96 },
        { x: 132, y: 415, width: 96 },
        { x: 234, y: 415, width: 96 },
        { x: 30, y: 459, width: 145 },
        { x: 185, y: 459, width: 145 },
      ],
      note: { x: 38, y: 528 },
    },
  },
  root: { x: 180, y: 80 },
  machine: {
    place: { x: 6, y: 570, width: 348, height: 106 },
    chip: { x: 166, y: 579 },
    note: { x: 30, y: 648 },
  },
  pools: [
    { at: { x: 180, y: 260 }, r: 280, colour: 'mint' },
    { at: { x: 180, y: 460 }, r: 200, colour: 'cyan' },
    { at: { x: 180, y: 630 }, r: 150, colour: 'blue' },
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

const drawingOf = (layout: Layout) => {
  const { machine } = layout;
  const chip = commandChipBox(machine.chip, COMMAND);

  return (
    <>
      <Pools pools={layout.pools} />
      <Place {...layout.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      <Place {...machine.place} name='your machine' isOutside delay={250} steps={[PROJECT_STEP]} />
      <Added step={MACHINE_STEP} box={chip} corner={chip.height / 2}>
        <CommandChip {...machine.chip} command={COMMAND} delay={200} steps={[MACHINE_STEP]} />
      </Added>
      <Part steps={[MACHINE_STEP]}>
        <FigureText {...machine.note} kind='note' delay={500}>
          one for all the projects on it
        </FigureText>
      </Part>
      {BANDS.map(band => (
        <Component key={band.id} band={band} layout={layout.bands[band.id]} />
      ))}
      <PlanTree plans={[openPlan('root', 'README', layout.root)]} delay={350} steps={[BANDS.at(-1)!.step]} />
      <RestCycle
        everyMs={REST_EVERY_MS}
        items={[
          <ReadSweep key='command' {...chip} corner={chip.height / 2} delay={300} />,
          ...BANDS.map(band => (
            <ReadSweep key={band.id} {...layout.bands[band.id].box} corner={BAND_CORNER} delay={300} />
          )),
        ]}
      />
    </>
  );
};

export const WhatAnInstallAdds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
