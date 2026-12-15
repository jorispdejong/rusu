import { Mark } from '@/figure/acts/flip';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { Pool } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { Block } from '@/visual/pages/how-rusu-works/block';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Row, blockBox, markOf } from '@/visual/pages/how-rusu-works/parts';

import { KINDS_SCENES, type KindsScene, type Note, type UserScene } from './kinds-scene';

const LABEL =
  'Three kinds of instructions. At the base stands the Rusu engine, with recursive planning and self-maintenance. It is the same in every project. On it stand the project instructions, PROJECT.md and the conventions. They are committed, and hold for every user of the project. On top stand the user instructions of two users, user A and user B. Each has a USER.md of their own, ignored by git. A convention of the project states that it needs a test user. The USER.md of user A holds the test user of user A, and the USER.md of user B holds the test user of user B. The project designs in Paper, and user B designs in code. Where the two disagree, the user instruction holds for user B, and the project instruction stays as it is. Agent a7f2 works for user A and reads the engine, the project instructions and the user instructions of user A, so it designs in Paper. Agent e41b works for user B and reads the same engine and the same project instructions, and the user instructions of user B, so it designs in code.';

const SUMMARY =
  'the engine is the same in every project, the project instructions hold for every user, and each user has their own user instructions, which hold for that user';

const STEPS: FigureStep[] = [
  { text: 'the Rusu engine is the base, the same in every project' },
  { text: 'the project instructions stand on it, committed, the same for every user of the project' },
  { text: 'two users work on the project, each with their own user instructions, ignored by git' },
  { text: 'a convention of the project states what it needs from a user, a test user' },
  { text: 'the user instructions of each user hold that user’s answer' },
  { text: 'the project designs in Paper and user B designs in code, so for user B the user instruction holds' },
  {
    agent: 'a7f2',
    text: 'works for user A, reads the engine, the project instructions and user A’s, and designs in Paper',
  },
  { agent: 'e41b', text: 'works for user B, reads the same two and user B’s, and designs in code' },
];

const ENGINE_STEP = 1;
const PROJECT_STEP = 2;
const USERS_STEP = 3;
const NEED_STEP = 4;
const ANSWER_STEP = 5;
const HOLDS_STEP = 6;

const ANA_AGENT = 'agent-of-user-a';
const BEN_AGENT = 'agent-of-user-b';
const AT_USER = 0;

const ANA_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, AT_USER, AT_USER];
const BEN_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, AT_USER];

const OUTLINE_CORNER = 14;
const BLOCK_CORNER = 10;
const FOLLOWS_AFTER_READ = 1800;

const routeOf = (user: UserScene): Route => ({ from: user.agent.from, legs: [user.agent.stand] });

const followed = (row: Row) => markOf(blockBox(row));

interface ScopeNoteProps {
  note: Note;
  steps: number[];
  children: string;
}

const ScopeNote = ({ note, steps, children }: ScopeNoteProps) => (
  <Part steps={steps}>
    <FigureText {...note.at} kind='note' anchor={note.anchor} delay={300}>
      {children}
    </FigureText>
  </Part>
);

interface UserLayerProps {
  user: UserScene;
  name: string;
  answer: string;
}

const UserLayer = ({ user, name, answer }: UserLayerProps) => (
  <>
    <Added step={USERS_STEP} box={user.outline} corner={OUTLINE_CORNER}>
      <OwnerOutline {...user.outline} owner='user' label={`user ${name}`} steps={[USERS_STEP]} />
      <Block {...user.file} name='USER.md' owner='user' delay={150} steps={[USERS_STEP]} />
    </Added>
    <User {...user.face} steps={[USERS_STEP]} />
    <ScopeNote note={user.note} steps={[USERS_STEP]}>
      ignored by git
    </ScopeNote>
    <Flow {...user.asked} owner='user' delay={200} steps={[ANSWER_STEP]} />
    <Added step={ANSWER_STEP} box={blockBox(user.answer)} corner={BLOCK_CORNER}>
      <Block {...user.answer} name={answer} owner='user' steps={[ANSWER_STEP]} />
    </Added>
  </>
);

interface FollowsProps {
  actor: string;
  row: Row;
}

const Follows = ({ actor, row }: FollowsProps) => (
  <OnArrival actor={actor} stop={AT_USER} still={<Mark {...followed(row)} kind='holds' />}>
    <PopCheck {...followed(row)} delay={FOLLOWS_AFTER_READ} />
  </OnArrival>
);

const drawingOf = (scene: KindsScene) => {
  const { engine, project, userA: ana, userB: ben } = scene;

  return (
    <>
      {scene.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Added step={ENGINE_STEP} box={engine.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...engine.outline} owner='engine' label='Rusu engine' steps={[ENGINE_STEP]} />
        <Block
          {...engine.planning}
          name='recursive planning'
          nameKind='thing'
          owner='engine'
          delay={150}
          steps={[ENGINE_STEP]}
        />
        <Block
          {...engine.upkeep}
          name='self-maintenance'
          nameKind='thing'
          owner='engine'
          delay={300}
          steps={[ENGINE_STEP]}
        />
      </Added>
      <ScopeNote note={engine.note} steps={[ENGINE_STEP]}>
        the same in every project
      </ScopeNote>
      <Added step={PROJECT_STEP} box={project.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...project.outline} owner='project' label='project' steps={[PROJECT_STEP]} />
        <Block {...project.manual} name='PROJECT.md' owner='project' delay={150} steps={[PROJECT_STEP]} />
        <Block
          {...project.conventions}
          name='conventions'
          nameKind='thing'
          owner='project'
          delay={300}
          steps={[PROJECT_STEP]}
        />
      </Added>
      <ScopeNote note={project.note} steps={[PROJECT_STEP]}>
        committed, for every user
      </ScopeNote>
      <Flow {...project.states} owner='project' steps={[NEED_STEP]} />
      <Added step={NEED_STEP} box={blockBox(project.need)} corner={BLOCK_CORNER}>
        <Block {...project.need} name='needs a test user' nameKind='thing' owner='project' steps={[NEED_STEP]} />
      </Added>
      <UserLayer user={ana} name='A' answer='test user: a' />
      <UserLayer user={ben} name='B' answer='test user: b' />
      <Added step={HOLDS_STEP} box={blockBox(project.design)} corner={BLOCK_CORNER}>
        <Block {...project.design} name='designs in Paper' nameKind='thing' owner='project' steps={[HOLDS_STEP]} />
      </Added>
      <Added step={HOLDS_STEP} box={blockBox(ben.design)} corner={BLOCK_CORNER}>
        <Block {...ben.design} name='designs in code' nameKind='thing' owner='user' delay={400} steps={[HOLDS_STEP]} />
      </Added>
      <Flow {...ben.holds} owner='user' delay={900} steps={[HOLDS_STEP]} />
      <OnArrival actor={ANA_AGENT} stop={AT_USER}>
        <ReadSweep {...engine.outline} corner={OUTLINE_CORNER} />
        <ReadSweep {...project.outline} corner={OUTLINE_CORNER} delay={300} />
        <ReadSweep {...ana.outline} corner={OUTLINE_CORNER} delay={600} />
      </OnArrival>
      <OnArrival actor={BEN_AGENT} stop={AT_USER}>
        <ReadSweep {...engine.outline} corner={OUTLINE_CORNER} />
        <ReadSweep {...project.outline} corner={OUTLINE_CORNER} delay={300} />
        <ReadSweep {...ben.outline} corner={OUTLINE_CORNER} delay={600} />
      </OnArrival>
      <Follows actor={ANA_AGENT} row={project.design} />
      <Follows actor={BEN_AGENT} row={ben.design} />
      <Actor
        id={ANA_AGENT}
        route={routeOf(ana)}
        stepStops={ANA_STOPS}
        restStop={AT_USER}
        rest='stay'
        names={['a7f2']}
      />
      <Actor
        id={BEN_AGENT}
        route={routeOf(ben)}
        stepStops={BEN_STOPS}
        restStop={AT_USER}
        rest='stay'
        names={['e41b']}
      />
    </>
  );
};

export const ThreeKinds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: KINDS_SCENES.wide.width, height: KINDS_SCENES.wide.height, drawing: drawingOf(KINDS_SCENES.wide) }}
    tall={{ width: KINDS_SCENES.tall.width, height: KINDS_SCENES.tall.height, drawing: drawingOf(KINDS_SCENES.tall) }}
    isNarrated={false}
  />
);
