import { themeOf } from '@rusu/ui/mark/colour';
import { type Scene, clamp } from '@rusu/ui/scene/scene';

import { type Agent, createAgent, isVisiting, moveTo, paintHead, paintTrail, visitOf } from '@/home/hero/agent';
import { createGrowth } from '@/home/hero/growth';
import { paintGrowth, paintShadow } from '@/home/hero/paint-growth';
import { poseOf } from '@/home/hero/pose';
import { type Ripple, isSpreading, paintRipple } from '@/home/hero/ripple';

const MOST_LOBES = 8;
const MAX_AGENTS = 3;
const FIRST_ARRIVAL_SECONDS = 0.5;
const ARRIVAL_AFTER_SEED_SECONDS = 0.3;
const HASTE_PER_LAYER = 0.3;
const TAKES_STEP_AFTER_SHARE = 0.3;
const SPREAD_PER_SECOND = 2.2;

const secondsToNextArrival = (layers: number): number => (1.6 + Math.random() * 1.4) / (1 + layers * HASTE_PER_LAYER);

export const createHeroScene = (): Scene => {
  const growth = createGrowth();
  const spread = Array.from({ length: MOST_LOBES }, () => 0);
  let agents: Agent[] = [];
  let ripples: Ripple[] = [];
  let nextArrival = FIRST_ARRIVAL_SECONDS;

  return {
    draw: ({ context, width, height, seconds, delta, note, isDark, isStill }) => {
      const theme = themeOf(isDark);
      if (isStill) {
        growth.finish();
        nextArrival = Infinity;
      }
      if (growth.startOverOnceSeeded(seconds)) {
        agents = [];
        nextArrival = seconds + ARRIVAL_AFTER_SEED_SECONDS;
      }
      const moment = growth.momentAt(seconds);
      const { seedShare } = moment;
      const layers = moment.layerShares.filter(share => share > 0).length;
      const pose = poseOf(moment, spread, width, height, seconds);

      if (seconds >= nextArrival && agents.length < MAX_AGENTS + layers && !growth.isSeeding()) {
        agents.push(createAgent(seconds, MOST_LOBES));
        nextArrival = seconds + secondsToNextArrival(layers);
      }

      const working = spread.map(() => false);
      for (const agent of agents) {
        const visit = visitOf(agent, pose, seconds);
        if (visit.phase === 'working') {
          working[agent.lobe % moment.form.member.count] = true;
          if (!agent.hasArrived) {
            agent.hasArrived = true;
            note(`agent ${agent.name}  joined and read the plans`);
          }
          if (!agent.hasTakenStep && visit.workShare > TAKES_STEP_AFTER_SHARE && growth.canTakeStep(seconds)) {
            agent.hasTakenStep = true;
            note(`agent ${agent.name}  ${growth.takeStep(seconds)}`);
          }
        }
        if (visit.phase === 'leaving' && !agent.hasLeft) {
          agent.hasLeft = true;
          ripples.push({ at: visit.leftFrom, born: seconds });
          note(`agent ${agent.name}  handed over, ready for the next`);
        }
        moveTo(agent, visit.place);
        paintTrail(context, agent, seconds, seedShare);
      }
      agents = agents.filter(agent => isVisiting(agent, seconds));
      ripples = ripples.filter(ripple => isSpreading(ripple, seconds));
      spread.forEach((value, lobe) => {
        const goal = working[lobe] ? 1 : 0;
        spread[lobe] = value + clamp((goal - value) * SPREAD_PER_SECOND * delta, -1, 1);
      });

      paintShadow(context, pose, theme, width, height);
      paintGrowth(context, moment, pose, spread);
      for (const ripple of ripples) paintRipple(context, ripple, seconds, pose.base);
      for (const agent of agents) paintHead(context, agent, theme, seconds, seedShare);
    },
  };
};
