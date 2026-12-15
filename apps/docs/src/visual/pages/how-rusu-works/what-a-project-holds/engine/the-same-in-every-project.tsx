import { Flash } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { Block } from '@/visual/pages/how-rusu-works/block';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, type Row, blockBox } from '@/visual/pages/how-rusu-works/parts';

type Bend = { from: Point; to: Point; via: Point };

type ProjectScene = {
  place: Box;
  own: { outline: Box; rows: Row[] };
  engine: { outline: Box; rows: Row[]; version: Point; edited?: Point };
  arrives: Bend;
};

type Scene = {
  width: number;
  height: number;
  first: ProjectScene;
  second: ProjectScene;
  release: Row;
};

type ProjectTale = { name: string; own: string[]; appears: number; edits?: number };

const LABEL =
  'The same in every project. One project holds the Rusu engine: the front door, the manuals and the hooks. Another project holds the same engine. Each project adds its own instructions on top, and those differ. The first holds PROJECT.md with conventions on design and testing. The second holds PROJECT.md with conventions on data and releases. The second project edits its copy of the manuals. A new version of the engine comes out. Each project takes it in, and the engine of both is the new version. The instructions each project wrote itself stay as they are, and so do the edited manuals.';

const SUMMARY =
  'every project holds the same engine, adds its own instructions on top, may edit its copy of the engine, and takes in a new version without losing either';

const STEPS: FigureStep[] = [
  { text: 'a project holds the Rusu engine' },
  { text: 'another project holds the same engine' },
  { text: 'each project adds its own instructions on top, and those differ' },
  { text: 'a project may also edit its copy of the engine, here the manuals' },
  { text: 'a new version of the engine comes out' },
  { text: 'each project takes it in, and its own instructions and its edit stay as they are' },
];

const FIRST_STEP = 1;
const SECOND_STEP = 2;
const OWN_STEP = 3;
const EDIT_STEP = 4;
const RELEASE_STEP = 5;
const UPGRADE_STEP = 6;

const ENGINE_PARTS = ['front door', 'manuals', 'hooks'];
const OLD_VERSION = 'version 1';
const NEW_VERSION = 'version 2';
const EDITED = 'edited';
const MANUALS = 1;

const FIRST: ProjectTale = { name: 'a project', own: ['PROJECT.md', 'design', 'testing'], appears: FIRST_STEP };
const SECOND: ProjectTale = {
  name: 'another project',
  own: ['PROJECT.md', 'data', 'releases'],
  appears: SECOND_STEP,
  edits: MANUALS,
};

const OUTLINE_CORNER = 14;
const BLOCK_CORNER = 10;

const WIDE: Scene = {
  width: 940,
  height: 380,
  first: {
    place: { x: 20, y: 14, width: 440, height: 282 },
    own: {
      outline: { x: 40, y: 100, width: 400, height: 56 },
      rows: [
        { x: 50, y: 110, width: 120 },
        { x: 180, y: 110, width: 120 },
        { x: 310, y: 110, width: 120 },
      ],
    },
    engine: {
      outline: { x: 40, y: 214, width: 400, height: 56 },
      rows: [
        { x: 50, y: 224, width: 120 },
        { x: 180, y: 224, width: 120 },
        { x: 310, y: 224, width: 120 },
      ],
      version: { x: 432, y: 204 },
    },
    arrives: { from: { x: 400, y: 326 }, to: { x: 240, y: 270 }, via: { x: 270, y: 326 } },
  },
  second: {
    place: { x: 480, y: 14, width: 440, height: 282 },
    own: {
      outline: { x: 500, y: 100, width: 400, height: 56 },
      rows: [
        { x: 510, y: 110, width: 120 },
        { x: 640, y: 110, width: 120 },
        { x: 770, y: 110, width: 120 },
      ],
    },
    engine: {
      outline: { x: 500, y: 214, width: 400, height: 56 },
      rows: [
        { x: 510, y: 224, width: 120 },
        { x: 640, y: 224, width: 120 },
        { x: 770, y: 224, width: 120 },
      ],
      version: { x: 892, y: 204 },
      edited: { x: 700, y: 204 },
    },
    arrives: { from: { x: 540, y: 326 }, to: { x: 700, y: 270 }, via: { x: 670, y: 326 } },
  },
  release: { x: 400, y: 318, width: 140 },
};

const TALL: Scene = {
  width: 360,
  height: 800,
  first: {
    place: { x: 6, y: 6, width: 348, height: 330 },
    own: {
      outline: { x: 20, y: 76, width: 320, height: 100 },
      rows: [
        { x: 30, y: 88, width: 145 },
        { x: 185, y: 88, width: 145 },
        { x: 30, y: 132, width: 145 },
      ],
    },
    engine: {
      outline: { x: 20, y: 220, width: 320, height: 100 },
      rows: [
        { x: 30, y: 232, width: 145 },
        { x: 185, y: 232, width: 145 },
        { x: 30, y: 276, width: 145 },
      ],
      version: { x: 330, y: 300 },
    },
    arrives: { from: { x: 180, y: 372 }, to: { x: 180, y: 336 }, via: { x: 180, y: 354 } },
  },
  second: {
    place: { x: 6, y: 444, width: 348, height: 330 },
    own: {
      outline: { x: 20, y: 514, width: 320, height: 100 },
      rows: [
        { x: 30, y: 526, width: 145 },
        { x: 185, y: 526, width: 145 },
        { x: 30, y: 570, width: 145 },
      ],
    },
    engine: {
      outline: { x: 20, y: 658, width: 320, height: 100 },
      rows: [
        { x: 30, y: 670, width: 145 },
        { x: 185, y: 670, width: 145 },
        { x: 30, y: 714, width: 145 },
      ],
      version: { x: 330, y: 738 },
      edited: { x: 257, y: 650 },
    },
    arrives: { from: { x: 180, y: 408 }, to: { x: 180, y: 444 }, via: { x: 180, y: 426 } },
  },
  release: { x: 110, y: 372, width: 140 },
};

interface ProjectProps {
  scene: ProjectScene;
  tale: ProjectTale;
}

interface EditProps {
  row: Row;
  name: string;
  note: Point;
}

const Edit = ({ row, name, note }: EditProps) => (
  <Part steps={[EDIT_STEP]}>
    <Added step={EDIT_STEP} box={blockBox(row)} corner={BLOCK_CORNER}>
      <Block {...row} name={name} nameKind='thing' owner='project' />
      <FigureText {...note} kind='note' anchor='middle' delay={300}>
        {EDITED}
      </FigureText>
    </Added>
    <OnStep at={[UPGRADE_STEP]}>
      <Flash {...blockBox(row)} corner={BLOCK_CORNER} />
    </OnStep>
  </Part>
);

const Project = ({ scene, tale }: ProjectProps) => (
  <>
    <Place {...scene.place} name={tale.name} steps={[tale.appears]} />
    <Flow {...scene.arrives} owner='engine' steps={[UPGRADE_STEP]} />
    <Added step={tale.appears} box={scene.engine.outline} corner={OUTLINE_CORNER}>
      <OwnerOutline {...scene.engine.outline} owner='engine' label='Rusu engine' delay={200} steps={[tale.appears]} />
      {ENGINE_PARTS.map((name, index) => (
        <Block
          key={name}
          {...scene.engine.rows[index]!}
          name={name}
          nameKind='thing'
          owner='engine'
          delay={300 + index * 120}
          steps={[tale.appears]}
        />
      ))}
    </Added>
    {tale.edits !== undefined && scene.engine.edited && (
      <Edit row={scene.engine.rows[tale.edits]!} name={ENGINE_PARTS[tale.edits]!} note={scene.engine.edited} />
    )}
    <Part steps={[tale.appears]} until={UPGRADE_STEP}>
      <FigureText {...scene.engine.version} kind='note' anchor='end' delay={500}>
        {OLD_VERSION}
      </FigureText>
    </Part>
    <Added step={UPGRADE_STEP} box={scene.engine.outline} corner={OUTLINE_CORNER}>
      <Part steps={[UPGRADE_STEP]}>
        <FigureText {...scene.engine.version} kind='note' anchor='end' delay={600} className='fill-blue'>
          {NEW_VERSION}
        </FigureText>
      </Part>
    </Added>
    <Added step={OWN_STEP} box={scene.own.outline} corner={OUTLINE_CORNER}>
      <OwnerOutline {...scene.own.outline} owner='project' label='project' steps={[OWN_STEP]} />
      {tale.own.map((name, index) => (
        <Block
          key={name}
          {...scene.own.rows[index]!}
          name={name}
          nameKind={index === 0 ? 'file' : 'thing'}
          owner='project'
          delay={150 + index * 120}
          steps={[OWN_STEP]}
        />
      ))}
    </Added>
  </>
);

const drawingOf = (scene: Scene) => (
  <>
    <Pool cx={scene.width / 2} cy={scene.height * 0.7} r={scene.width / 2.4} colour='blue' />
    <Pool cx={scene.width / 2} cy={scene.height * 0.25} r={scene.width / 3} colour='cyan' />
    <Project scene={scene.first} tale={FIRST} />
    <Project scene={scene.second} tale={SECOND} />
    <Added step={RELEASE_STEP} box={blockBox(scene.release)} corner={BLOCK_CORNER}>
      <Block {...scene.release} name={NEW_VERSION} nameKind='thing' owner='engine' steps={[RELEASE_STEP]} />
    </Added>
  </>
);

export const TheSameInEveryProject = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
