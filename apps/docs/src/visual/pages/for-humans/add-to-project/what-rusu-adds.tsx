import { ReadSweep } from '@/figure/drawings/effects';
import { Place } from '@/figure/drawings/place';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Owner } from '@/figure/look/owner';
import { Part } from '@/figure/player/part';
import { RestCycle } from '@/figure/player/rest-loop';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { type OutlineOwner, OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { openPlan } from '@/visual/pages/for-humans/parts';

import { type AddsScene, type BandId, type BandLayout, TALL, WIDE } from './what-rusu-adds-scene';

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
    outline: 'project',
    note: 'one root plan, nothing under it yet',
    blocks: [],
  },
];

interface ComponentBandProps {
  band: Band;
  layout: BandLayout;
}

const ComponentBand = ({ band, layout }: ComponentBandProps) => (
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

const drawingOf = (layout: AddsScene) => (
  <>
    <Pools pools={layout.pools} />
    <Place {...layout.project} name='project' delay={100} steps={[PROJECT_STEP]} />
    {BANDS.map(band => (
      <ComponentBand key={band.id} band={band} layout={layout.bands[band.id]} />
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
