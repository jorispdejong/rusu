import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { cardBox } from '@/figure/drawings/file-card';
import { CARD_CORNER, FileCard } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import { Added } from '@/visual/pages/for-humans/added';
import { BLOCK_CORNER, Block } from '@/visual/pages/for-humans/block';
import { OUTLINE_CORNER, OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { blockBox } from '@/visual/pages/for-humans/parts';
import { ScopeNote } from '@/visual/pages/for-humans/scope-note';

import { Follows } from './follows';
import { TOOL_SCENES, type ToolScene, type ToolUser, routeOfA, routeOfB } from './tool-scene';
import {
  CONVENTION_STEP,
  LABEL,
  NO_TOOL_STEP,
  RULES_STEP,
  STEPS,
  SUMMARY,
  TOOL,
  TOOL_STEP,
  USERS_STEP,
} from './tool-story';

const AGENT_OF_A = 'agent-of-user-a';
const AGENT_OF_B = 'agent-of-user-b';
const AT_USER = 0;
const AT_TOOL = 1;

const STOPS_OF_A = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, AT_USER, AT_TOOL, AT_TOOL];
const STOPS_OF_B = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, AT_USER];

interface ToolUserViewProps {
  user: ToolUser;
  name: string;
  answer: string;
  answerStep: number;
}

const ToolUserView = ({ user, name, answer, answerStep }: ToolUserViewProps) => (
  <>
    <Added step={USERS_STEP} box={user.outline} corner={OUTLINE_CORNER}>
      <OwnerOutline {...user.outline} owner='user' label={`user ${name}`} steps={[USERS_STEP]} />
      <Block {...user.file} name='USER.md' owner='user' delay={150} steps={[USERS_STEP]} />
    </Added>
    <User {...user.face} steps={[USERS_STEP]} />
    <ScopeNote note={user.note} steps={[USERS_STEP]}>
      ignored by git
    </ScopeNote>
    <Added step={answerStep} box={blockBox(user.answer)} corner={BLOCK_CORNER}>
      <Block {...user.answer} name={answer} nameKind='thing' owner='user' steps={[answerStep]} />
    </Added>
    <Flow {...user.holds} owner='user' delay={200} steps={[RULES_STEP]} />
  </>
);

interface ReadsProps {
  actor: string;
  scene: ToolScene;
  user: ToolUser;
}

const Reads = ({ actor, scene, user }: ReadsProps) => (
  <OnArrival actor={actor} stop={AT_USER}>
    <ReadSweep {...scene.convention.outline} corner={OUTLINE_CORNER} />
    <ReadSweep {...user.outline} corner={OUTLINE_CORNER} delay={600} />
  </OnArrival>
);

const drawingOf = (scene: ToolScene) => {
  const { convention, userA, userB } = scene;

  return (
    <>
      <Pools pools={scene.pools} />
      <Place {...scene.project} name='project' delay={100} steps={[CONVENTION_STEP]} />
      <Added step={CONVENTION_STEP} box={convention.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...convention.outline} owner='project' label='a convention' steps={[CONVENTION_STEP]} />
        <Block
          {...convention.withTool}
          name='with Paper: design there first'
          nameKind='thing'
          owner='project'
          delay={150}
          steps={[CONVENTION_STEP]}
        />
        <Block
          {...convention.withoutTool}
          name='without it: design in code'
          nameKind='thing'
          owner='project'
          delay={300}
          steps={[CONVENTION_STEP]}
        />
      </Added>
      <ScopeNote note={convention.note} steps={[CONVENTION_STEP]}>
        committed, for every user
      </ScopeNote>
      <Place {...scene.outside} name='outside' isOutside delay={100} steps={[TOOL_STEP]} />
      <FileCard {...scene.tool} name={TOOL} owner='outside' delay={300} steps={[TOOL_STEP]} />
      <ToolUserView user={userA} name='A' answer='has Paper' answerStep={TOOL_STEP} />
      <ToolUserView user={userB} name='B' answer='has no Paper' answerStep={NO_TOOL_STEP} />
      <Flow {...scene.reaches} owner='user' delay={600} steps={[TOOL_STEP]} />
      <Reads actor={AGENT_OF_A} scene={scene} user={userA} />
      <Reads actor={AGENT_OF_B} scene={scene} user={userB} />
      <OnArrival actor={AGENT_OF_A} stop={AT_TOOL}>
        <Flash {...cardBox(scene.tool, TOOL)} corner={CARD_CORNER} />
      </OnArrival>
      <Follows actor={AGENT_OF_A} stop={AT_USER} row={convention.withTool} />
      <Follows actor={AGENT_OF_B} stop={AT_USER} row={convention.withoutTool} />
      <Actor
        id={AGENT_OF_A}
        route={routeOfA(scene)}
        stepStops={STOPS_OF_A}
        restStop={AT_TOOL}
        rest='stay'
        names={['a7f2']}
      />
      <Actor
        id={AGENT_OF_B}
        route={routeOfB(scene)}
        stepStops={STOPS_OF_B}
        restStop={AT_USER}
        rest='stay'
        names={['e41b']}
      />
    </>
  );
};

export const OneUsersTool = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: TOOL_SCENES.wide.width, height: TOOL_SCENES.wide.height, drawing: drawingOf(TOOL_SCENES.wide) }}
    tall={{ width: TOOL_SCENES.tall.width, height: TOOL_SCENES.tall.height, drawing: drawingOf(TOOL_SCENES.tall) }}
    isNarrated={false}
  />
);
