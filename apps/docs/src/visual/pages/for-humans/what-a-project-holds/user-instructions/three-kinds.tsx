import { Mark } from '@/figure/acts/flip';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Row, blockBox, markOf } from '@/visual/pages/for-humans/parts';

import { KINDS_SCENES, type KindsScene, type UserScene } from './kinds-scene';
import {
  ANSWER_STEP,
  ENGINE_STEP,
  HOLDS_STEP,
  LABEL,
  NEED_STEP,
  PROJECT_STEP,
  STEPS,
  SUMMARY,
  USERS_STEP,
} from './kinds-story';
import { ScopeNote } from './scope-note';

const AGENT_OF_A = 'agent-of-user-a';
const AGENT_OF_B = 'agent-of-user-b';
const AT_USER = 0;

const STOPS_OF_A = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, AT_USER, AT_USER];
const STOPS_OF_B = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, AT_USER];

const OUTLINE_CORNER = 14;
const BLOCK_CORNER = 10;
const FOLLOWS_AFTER_READ = 1800;

const routeOf = (user: UserScene): Route => ({ from: user.agent.from, legs: [user.agent.stand] });

const followed = (row: Row) => markOf(blockBox(row));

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
  const { engine, project, userA, userB } = scene;

  return (
    <>
      <Pools pools={scene.pools} />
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
      <UserLayer user={userA} name='A' answer='test user: a' />
      <UserLayer user={userB} name='B' answer='test user: b' />
      <Added step={HOLDS_STEP} box={blockBox(project.design)} corner={BLOCK_CORNER}>
        <Block {...project.design} name='designs in Paper' nameKind='thing' owner='project' steps={[HOLDS_STEP]} />
      </Added>
      <Added step={HOLDS_STEP} box={blockBox(userB.design)} corner={BLOCK_CORNER}>
        <Block
          {...userB.design}
          name='designs in code'
          nameKind='thing'
          owner='user'
          delay={400}
          steps={[HOLDS_STEP]}
        />
      </Added>
      <Flow {...userB.holds} owner='user' delay={900} steps={[HOLDS_STEP]} />
      <OnArrival actor={AGENT_OF_A} stop={AT_USER}>
        <ReadSweep {...engine.outline} corner={OUTLINE_CORNER} />
        <ReadSweep {...project.outline} corner={OUTLINE_CORNER} delay={300} />
        <ReadSweep {...userA.outline} corner={OUTLINE_CORNER} delay={600} />
      </OnArrival>
      <OnArrival actor={AGENT_OF_B} stop={AT_USER}>
        <ReadSweep {...engine.outline} corner={OUTLINE_CORNER} />
        <ReadSweep {...project.outline} corner={OUTLINE_CORNER} delay={300} />
        <ReadSweep {...userB.outline} corner={OUTLINE_CORNER} delay={600} />
      </OnArrival>
      <Follows actor={AGENT_OF_A} row={project.design} />
      <Follows actor={AGENT_OF_B} row={userB.design} />
      <Actor
        id={AGENT_OF_A}
        route={routeOf(userA)}
        stepStops={STOPS_OF_A}
        restStop={AT_USER}
        rest='stay'
        names={['a7f2']}
      />
      <Actor
        id={AGENT_OF_B}
        route={routeOf(userB)}
        stepStops={STOPS_OF_B}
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
