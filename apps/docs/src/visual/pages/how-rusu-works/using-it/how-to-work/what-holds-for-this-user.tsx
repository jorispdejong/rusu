import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import type { Route } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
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
import { blockBox } from '@/visual/pages/how-rusu-works/parts';

import { type Note, USER_SCENES, type UserScene } from './user-scene';

const LABEL =
  'What holds for this user. Agent a7f2 reads testing.md, the one convention its work needs. testing.md is the project’s, the same for every user, and states that a test needs a test user. The test user differs for each user, so the project leaves it to each user. Agent a7f2 works for user A, who has a USER.md of their own, for user A only. The agent follows the need to the USER.md of user A, and takes the answer there: test user a.';

const SUMMARY =
  'a convention states what it needs from a user, and the agent takes the answer from the USER.md of its own user';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'reads testing.md, the one convention its work needs, the same for every user' },
  { agent: 'a7f2', text: 'reads that a test needs a test user, which the project leaves to each user' },
  { text: 'user A, for whom a7f2 works, has a USER.md of their own' },
  { agent: 'a7f2', text: 'follows the need to the USER.md of user A' },
  { agent: 'a7f2', text: 'takes the test user of user A, and knows how to work' },
];

const PROJECT_STEP = 1;
const NEED_STEP = 2;
const USER_STEP = 3;
const ASKED_STEP = 4;
const ANSWER_STEP = 5;

const AT_TESTING = 0;
const AT_NEED = 1;
const AT_USER = 2;

const READER_STOPS = [AT_TESTING, AT_NEED, AT_NEED, AT_USER, AT_USER];
const READER = 'reader';
const READER_NAMES = ['a7f2', '3c9e'];

const OUTLINE_CORNER = 14;
const BLOCK_CORNER = 10;

const readerRoute = (scene: UserScene): Route => ({
  from: scene.reader.from,
  legs: [scene.reader.testing, scene.reader.need, scene.reader.user],
  exit: scene.reader.exit,
});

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

const drawingOf = (scene: UserScene) => {
  const { user, project } = scene;

  return (
    <>
      {scene.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Added step={PROJECT_STEP} box={project.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...project.outline} owner='project' label='project' steps={[PROJECT_STEP]} />
        <Block {...project.testing} name='testing.md' owner='project' delay={150} steps={[PROJECT_STEP]} />
      </Added>
      <ScopeNote note={project.note} steps={[PROJECT_STEP]}>
        for every user
      </ScopeNote>
      <Flow {...project.states} owner='project' steps={[NEED_STEP]} />
      <Added step={NEED_STEP} box={blockBox(project.need)} corner={BLOCK_CORNER}>
        <Block {...project.need} name='needs a test user' nameKind='thing' owner='project' steps={[NEED_STEP]} />
      </Added>
      <Added step={USER_STEP} box={user.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...user.outline} owner='user' label='user A' steps={[USER_STEP]} />
        <Block {...user.file} name='USER.md' owner='user' delay={150} steps={[USER_STEP]} />
      </Added>
      <User {...user.face} steps={[USER_STEP]} />
      <ScopeNote note={user.note} steps={[USER_STEP]}>
        for user A only
      </ScopeNote>
      <Flow {...scene.asked} owner='user' delay={200} steps={[ASKED_STEP]} />
      <Added step={ANSWER_STEP} box={blockBox(user.answer)} corner={BLOCK_CORNER}>
        <Block {...user.answer} name='test user: a' owner='user' steps={[ANSWER_STEP]} />
      </Added>
      <OnArrival actor={READER} stop={AT_TESTING}>
        <ReadSweep {...blockBox(project.testing)} corner={BLOCK_CORNER} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_NEED}>
        <Flash {...blockBox(project.need)} corner={BLOCK_CORNER} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_USER}>
        <ReadSweep {...user.outline} corner={OUTLINE_CORNER} />
      </OnArrival>
      <Actor id={READER} route={readerRoute(scene)} stepStops={READER_STOPS} names={READER_NAMES} />
    </>
  );
};

export const WhatHoldsForThisUser = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: USER_SCENES.wide.width, height: USER_SCENES.wide.height, drawing: drawingOf(USER_SCENES.wide) }}
    tall={{ width: USER_SCENES.tall.width, height: USER_SCENES.tall.height, drawing: drawingOf(USER_SCENES.tall) }}
    isNarrated={false}
  />
);
