import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Choice } from '@/figure/drawings/choice';
import { CommandChip } from '@/figure/drawings/command-chip';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { Pools } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { SHEET_CORNER } from '@/figure/drawings/sheet-layout';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';
import { BLOCK_CORNER, Block } from '@/visual/pages/for-humans/block';
import { OUTLINE_CORNER, OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { blockBox } from '@/visual/pages/for-humans/parts';
import { ScopeNote } from '@/visual/pages/for-humans/scope-note';

import { SET_UP_SCENES, type SetUpScene, outputBox, questionBox, routeOf } from './set-up-scene';
import {
  ASK_STEP,
  CLONE_STEP,
  DONE_LINES,
  DONE_STEP,
  FIND,
  INIT,
  INIT_LINES,
  INIT_STEP,
  LABEL,
  NOTICE_LINES,
  NOTICE_STEP,
  QUESTION_LINES,
  STEPS,
  SUMMARY,
  WRITE_STEP,
} from './set-up-story';

const AGENT = 'agent-of-user-b';
const AT_CHIP = 0;
const AT_GUIDE = 1;
const AT_PROJECT = 2;
const AT_QUESTION = 3;
const AT_USER = 4;
const AT_RERUN = 5;
const STOPS = [ABSENT, AT_CHIP, AT_CHIP, AT_GUIDE, AT_PROJECT, AT_QUESTION, AT_QUESTION, AT_USER, AT_RERUN];

const WRITE_DELAY = 700;
const LAST_WRITE_DELAY = 1500;

interface OutputProps {
  scene: SetUpScene;
  command: string;
  lines: SheetLine[];
  step: number;
  until?: number;
}

const Output = ({ scene, command, lines, step, until }: OutputProps) => (
  <Part steps={[step]} until={until}>
    <CommandChip {...scene.chip} command={command} />
    <Sheet {...outputBox(scene, lines)} caps='output' owner='engine' lines={lines} delay={900} />
  </Part>
);

const drawingOf = (scene: SetUpScene) => {
  const { user, project, engine } = scene;

  return (
    <>
      <Pools pools={scene.pools} />
      <OwnerOutline {...engine.outline} owner='engine' label='Rusu engine' steps={[CLONE_STEP]} />
      <Block {...engine.guide} name='SET_UP_USER.md' owner='engine' delay={150} steps={[CLONE_STEP]} />
      <OwnerOutline {...project.outline} owner='project' label='project' steps={[CLONE_STEP]} />
      <Block {...project.manual} name='PROJECT.md' owner='project' delay={300} steps={[CLONE_STEP]} />
      <Block
        {...project.need}
        name='needs a test user'
        nameKind='thing'
        owner='project'
        delay={400}
        steps={[CLONE_STEP]}
      />
      <ScopeNote note={project.note} steps={[CLONE_STEP]}>
        committed, cloned
      </ScopeNote>
      <OwnerOutline {...user.outline} owner='user' label='user B' delay={500} steps={[CLONE_STEP]} />
      <User {...user.face} label='user B' delay={500} steps={[CLONE_STEP]} />
      <ScopeNote note={user.note} steps={[CLONE_STEP]}>
        ignored by git
      </ScopeNote>
      <Part steps={[CLONE_STEP]} until={WRITE_STEP}>
        <FigureText {...user.empty} kind='note' anchor='middle' delay={700}>
          no USER.md yet
        </FigureText>
      </Part>
      <Output scene={scene} command={FIND} lines={NOTICE_LINES} step={NOTICE_STEP} until={INIT_STEP} />
      <Output scene={scene} command={INIT} lines={INIT_LINES} step={INIT_STEP} until={DONE_STEP} />
      <Output scene={scene} command={FIND} lines={DONE_LINES} step={DONE_STEP} />
      <Sheet {...scene.question} caps='one question' owner='agent' lines={QUESTION_LINES} steps={[ASK_STEP]} />
      <Choice {...user.choice} delay={300} steps={[WRITE_STEP]} />
      <Added step={WRITE_STEP} box={blockBox(user.answer)} corner={BLOCK_CORNER}>
        <Block
          {...user.answer}
          name='test user: b'
          nameKind='thing'
          owner='user'
          delay={WRITE_DELAY}
          steps={[WRITE_STEP]}
        />
      </Added>
      <Added step={WRITE_STEP} box={blockBox(user.file)} corner={BLOCK_CORNER}>
        <Block {...user.file} name='USER.md' owner='user' delay={LAST_WRITE_DELAY} steps={[WRITE_STEP]} />
      </Added>
      <OnArrival actor={AGENT} stop={AT_GUIDE}>
        <ReadSweep {...blockBox(engine.guide)} corner={BLOCK_CORNER} />
        <ReadSweep {...blockBox(project.manual)} corner={BLOCK_CORNER} delay={900} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_PROJECT}>
        <Flash {...blockBox(project.need)} corner={BLOCK_CORNER} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_QUESTION}>
        <ReadSweep {...questionBox(scene)} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_RERUN}>
        <ReadSweep {...user.outline} corner={OUTLINE_CORNER} />
      </OnArrival>
      <Actor id={AGENT} route={routeOf(scene)} stepStops={STOPS} rest='stay' restStop={AT_RERUN} names={['e41b']} />
    </>
  );
};

export const SetUpOnce = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: SET_UP_SCENES.wide.width,
      height: SET_UP_SCENES.wide.height,
      drawing: drawingOf(SET_UP_SCENES.wide),
    }}
    tall={{
      width: SET_UP_SCENES.tall.width,
      height: SET_UP_SCENES.tall.height,
      drawing: drawingOf(SET_UP_SCENES.tall),
    }}
    isNarrated={false}
  />
);
