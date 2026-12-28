import { Actor } from '@/figure/agent/actor';
import { ABSENT } from '@/figure/agent/route';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Owner } from '@/figure/look/owner';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import { ASSISTANT, FIRST_ROW, type Row, USER_LABEL, childRow, routeThrough, rowIn, straight, workSpot } from './parts';

const LABEL =
  'What is inside. The folder Development holds shop and move-abroad, each with its own Rusu, and the folder orchestration beside them. An agent walks through orchestration. In _rusu stands how orchestration itself works. In projects stands one small file for each project, shop.md and move-abroad.md, and each leads to the project it is about. Orchestration only reads those projects. In one-offs stand small plans without a project of their own: renew-passport.md, plan-holiday and booking-app.md. In surface stands the app through which the user sees and answers everything.';

const SUMMARY = 'one folder beside your projects holds all that the assistant needs';

const STEPS: FigureStep[] = [
  { text: 'orchestration stands beside the projects, in a folder of its own' },
  { text: '_rusu/ holds how orchestration itself works' },
  { text: 'projects/ holds one small file per project, and leads to each of them' },
  { text: 'one-offs/ holds small plans that have no project of their own' },
  { text: 'surface/ is the app where the user sees and answers everything' },
];

const FOLDER_STEP = 1;

type PartName = 'rusu' | 'projects' | 'oneOffs' | 'surface';

type Inside = { key: PartName; name: string; owner: Owner; step: number; children: string[] };

const INSIDE: Inside[] = [
  { key: 'rusu', name: '_rusu/', owner: 'engine', step: 2, children: ['PROJECT.md', 'plans/'] },
  { key: 'projects', name: 'projects/', owner: 'project', step: 3, children: ['shop.md', 'move-abroad.md'] },
  {
    key: 'oneOffs',
    name: 'one-offs/',
    owner: 'project',
    step: 4,
    children: ['renew-passport.md', 'plan-holiday/', 'booking-app.md'],
  },
  { key: 'surface', name: 'surface/', owner: 'user', step: 5, children: ['what needs you', 'what happened'] },
];

const PROJECTS_STEP = 3;
const SURFACE_STEP = 5;

type Layout = {
  width: number;
  height: number;
  around: Box;
  folder: Box;
  heads: Record<PartName, Row>;
  projects: Box[];
  leads: Bend[];
  readsOnly: Point;
  user: Point;
  shows: Bend;
  pools: PoolSpot[];
};

const WIDE: Layout = {
  width: 940,
  height: 494,
  around: { x: 104, y: 8, width: 828, height: 478 },
  folder: { x: 124, y: 62, width: 540, height: 404 },
  heads: {
    rusu: { x: 144, y: 110, width: 240 },
    projects: { x: 404, y: 110, width: 240 },
    surface: { x: 144, y: 270, width: 240 },
    oneOffs: { x: 404, y: 270, width: 240 },
  },
  projects: [
    { x: 712, y: 84, width: 204, height: 110 },
    { x: 712, y: 214, width: 204, height: 110 },
  ],
  leads: [
    { from: { x: 648, y: 176 }, to: { x: 704, y: 140 }, via: { x: 682, y: 172 } },
    { from: { x: 648, y: 222 }, to: { x: 704, y: 266 }, via: { x: 684, y: 226 } },
  ],
  readsOnly: { x: 814, y: 352 },
  user: { x: 46, y: 290 },
  shows: straight({ x: 136, y: 290 }, { x: 78, y: 290 }),
  pools: [
    { at: { x: 380, y: 240 }, r: 290, colour: 'mint' },
    { at: { x: 800, y: 200 }, r: 220, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 1096,
  around: { x: 4, y: 108, width: 352, height: 980 },
  folder: { x: 14, y: 160, width: 332, height: 712 },
  heads: {
    surface: { x: 28, y: 208, width: 304 },
    rusu: { x: 28, y: 362, width: 304 },
    oneOffs: { x: 28, y: 516, width: 304 },
    projects: { x: 28, y: 716, width: 304 },
  },
  projects: [
    { x: 14, y: 920, width: 160, height: 110 },
    { x: 186, y: 920, width: 160, height: 110 },
  ],
  leads: [straight({ x: 94, y: 878 }, { x: 94, y: 912 }), straight({ x: 266, y: 878 }, { x: 266, y: 912 })],
  readsOnly: { x: 180, y: 1060 },
  user: { x: 290, y: 34 },
  shows: straight({ x: 290, y: 200 }, { x: 290, y: 90 }),
  pools: [
    { at: { x: 180, y: 400 }, r: 270, colour: 'mint' },
    { at: { x: 180, y: 960 }, r: 200, colour: 'cyan' },
  ],
};

const PROJECT_NAMES = ['shop/', 'move-abroad/'];

const drawingOf = (layout: Layout) => {
  const { folder, heads } = layout;
  const stops = INSIDE.map(inside => workSpot(heads[inside.key]));

  return (
    <>
      <Pools pools={layout.pools} />
      <Place {...layout.around} name='Development/' isOutside steps={[FOLDER_STEP]} />
      {layout.projects.map((box, index) => (
        <Place key={index} {...box} name={PROJECT_NAMES[index]} delay={300 + index * 150} steps={[FOLDER_STEP]} />
      ))}
      {layout.projects.map((box, index) => (
        <FolderRow
          key={index}
          {...rowIn(box, FIRST_ROW)}
          name='_rusu/'
          owner='engine'
          delay={500 + index * 150}
          steps={[FOLDER_STEP]}
        />
      ))}
      <FolderCard {...folder} name='orchestration/' delay={700} steps={[FOLDER_STEP]} />
      {INSIDE.map(inside => (
        <Part key={inside.key} steps={[inside.step]}>
          <FolderRow {...heads[inside.key]} name={inside.name} owner={inside.owner} />
          {inside.children.map((child, index) => (
            <FolderRow
              key={child}
              {...childRow(heads[inside.key], index + 1)}
              name={child}
              owner={inside.owner}
              nameKind={inside.key === 'surface' ? 'thing' : 'file'}
              delay={250 + index * 180}
            />
          ))}
        </Part>
      ))}
      {layout.leads.map((lead, index) => (
        <Flow key={index} {...lead} owner='project' delay={700 + index * 250} steps={[PROJECTS_STEP]} />
      ))}
      <Part steps={[PROJECTS_STEP]}>
        <FigureText {...layout.readsOnly} kind='note' anchor='middle' delay={1100}>
          orchestration only reads these
        </FigureText>
      </Part>
      <User {...layout.user} label={USER_LABEL} steps={[SURFACE_STEP]} delay={300} />
      <Flow {...layout.shows} owner='user' delay={600} steps={[SURFACE_STEP]} />
      <Actor
        id={ASSISTANT}
        route={routeThrough({ x: folder.x + folder.width / 2, y: folder.y + folder.height + 24 }, stops)}
        stepStops={[ABSENT, ...stops.map((_, index) => index)]}
        names={[ASSISTANT]}
        delay={0}
      />
    </>
  );
};

export const WhatIsInside = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
