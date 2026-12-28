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
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Row, blockBox } from '@/visual/pages/for-humans/parts';

import { type ProjectScene, type Scene, TALL, WIDE } from './same-engine-scene';

type ProjectTale = { name: string; own: string[]; appears: number; edits?: number };

const LABEL =
  'The same in every project. One project holds the Rusu engine: the front door, the manuals and the git hook. Another project holds the same engine. Each project adds its own instructions on top, and those differ. The first holds PROJECT.md with conventions on design and testing. The second holds PROJECT.md with conventions on data and releases. The second project edits its copy of the manuals. A new version of the engine comes out. Each project takes it in, and the engine of both is the new version. The instructions each project wrote itself stay as they are, and so do the edited manuals.';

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

const ENGINE_PARTS = ['front door', 'manuals', 'git hook'];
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
