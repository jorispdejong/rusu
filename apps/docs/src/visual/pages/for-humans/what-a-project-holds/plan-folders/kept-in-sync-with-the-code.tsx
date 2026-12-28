import { DiffLines } from '@/figure/acts/diff-lines';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Flash } from '@/figure/drawings/effects';
import { FileCard, fileWidth } from '@/figure/drawings/file-card';
import { Track } from '@/figure/drawings/flow';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Pool } from '@/figure/drawings/pool';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { KeptMark } from '@/visual/pages/for-humans/kept-mark';
import { capsuleBox, markOf, openPlan } from '@/visual/pages/for-humans/parts';

import { NEED_WIDTH, type Need } from './need';
import { CAPSULE_CORNER } from './scope-ring';

const SYNC = {
  height: 238,
  plans: { signIn: { x: 88, y: 40 }, account: { x: 88, y: 130 } },
  code: { signIn: { x: 226, y: 33 }, account: { x: 226, y: 123 } },
  diff: { x: 226, y: 178 },
};

const SIGN_IN_CODE = 'src/sign-in/';
const ACCOUNT_CODE = 'src/account/';

const SyncDrawing = () => {
  const signIn = capsuleBox({ ...SYNC.plans.signIn, label: 'sign-in' });
  const account = capsuleBox({ ...SYNC.plans.account, label: 'account' });
  const codeWidth = fileWidth(SIGN_IN_CODE);
  const linkOf = (plan: Box, code: Point) =>
    `M ${plan.x + plan.width} ${plan.y + plan.height / 2} L ${code.x} ${plan.y + plan.height / 2}`;
  return (
    <>
      <Pool cx={200} cy={120} r={200} colour='mint' />
      <Part steps={[1]}>
        <FigureText x={signIn.x + signIn.width / 2} y={20} kind='caps' anchor='middle' className='fill-ink/55'>
          plans
        </FigureText>
        <FigureText x={SYNC.code.signIn.x + codeWidth / 2} y={20} kind='caps' anchor='middle' className='fill-ink/55'>
          code
        </FigureText>
        <Track
          d={linkOf(signIn, SYNC.code.signIn)}
          owner='project'
          comets={1}
          periodMs={3600}
          delay={300}
          steps={[1]}
        />
        <Track
          d={linkOf(account, SYNC.code.account)}
          owner='project'
          comets={1}
          periodMs={3600}
          delay={500}
          steps={[1]}
        />
        <PlanTree
          plans={[openPlan('signIn', 'sign-in', SYNC.plans.signIn), openPlan('account', 'account', SYNC.plans.account)]}
          delay={100}
        />
        <FileCard {...SYNC.code.signIn} name={SIGN_IN_CODE} owner='project' delay={200} />
        <FileCard {...SYNC.code.account} name={ACCOUNT_CODE} owner='project' delay={300} />
      </Part>
      <Part steps={[2]}>
        <DiffLines
          {...SYNC.diff}
          width={codeWidth}
          lines={[
            { kind: 'remove', text: 'name only' },
            { kind: 'add', text: 'name and photo' },
          ]}
        />
      </Part>
      <OnArrival actor='keeper' stop={0}>
        <Flash {...SYNC.code.account} width={codeWidth} height={44} corner={14} />
      </OnArrival>
      <Part steps={[2]}>
        <KeptMark actor='keeper' stop={1} behindAt={0} box={account} corner={CAPSULE_CORNER} mark={markOf(account)} />
      </Part>
      <Actor
        id='keeper'
        route={{
          from: { x: NEED_WIDTH + 30, y: 145 },
          legs: [
            { to: { x: SYNC.code.account.x + codeWidth + 14, y: 145 }, tag: 'above' },
            { to: { x: account.x - 16, y: 145 }, tag: 'above' },
          ],
          exit: { x: NEED_WIDTH + 30, y: 145 },
        }}
        stepStops={[ABSENT, 0, 1]}
        names={['e41b', '9b05', '5d10', '7a3c']}
      />
    </>
  );
};

export const KEPT_IN_SYNC_WITH_THE_CODE: Need = {
  name: 'Kept in sync with the code',
  label:
    'Kept in sync with the code. The plans sign-in and account each have a line to their code, src/sign-in/ and src/account/. An agent changes the code of account from name only to name and photo, and the plan account is flagged as out of sync. The agent brings the plan back in line and the flag turns to a check, again and again as the code changes.',
  summary: 'each plan file is linked to its code, and is brought back in line when the code changes',
  steps: [
    { text: 'each plan file is linked to the code it describes' },
    { agent: 'e41b', text: 'changes the code of account, and the plan linked to it is flagged' },
    { agent: 'e41b', text: 'brings the plan back in line' },
  ],
  height: SYNC.height,
  Drawing: SyncDrawing,
};
