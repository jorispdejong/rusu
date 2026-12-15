import { formBetween, mix } from '@rusu/ui/mark/blend';
import { CORAL, paint, themeOf } from '@rusu/ui/mark/colour';
import type { Form } from '@rusu/ui/mark/forms';
import { FULL_TURN, HOME, loopsOf, pointOn, reachOf } from '@rusu/ui/mark/geometry';
import { paintLines, paintMark } from '@rusu/ui/mark/paint-mark';
import { type Point, type Scene, clamp, smooth } from '@rusu/ui/scene/scene';

import { FINISHED_MARK, LADDER, LAYER_TONES } from '@/home/hero-ladder';

const ARRIVE_SECONDS = 1.5;
const WORK_SECONDS = 4.6;
const LEAVE_SECONDS = 1.5;
const VISIT_SECONDS = ARRIVE_SECONDS + WORK_SECONDS + LEAVE_SECONDS;
const RESHAPES_AFTER_SHARE = 0.3;
const MORPH_SECONDS = 2.2;
const SEED_SECONDS = 3.4;
const SEED_SWELL = 0.3;
const LAYER_RATIO = 1.3;
const LAYER_TURN = FULL_TURN / 16;
const LAYER_APPEARS_BY = 0.4;
const SIZE_GAIN = 0.22;
const AGENTS_PER_LAYER = 1;
const HASTE_PER_LAYER = 0.3;
const PEAK_HOLD_SECONDS = 5;
const SMALLEST_DRAWN_PIXELS = 5;
const MAX_AGENTS = 3;
const MOST_LOBES = 8;
const TRAIL_LENGTH = 30;
const ORBIT_SCALE = 1.16;
const ORBIT_SWEEP = FULL_TURN * 1.2;
const SPREAD_PER_SECOND = 2.2;
const SPREAD_DISTANCE = 0.07;
const RIPPLE_SECONDS = 1.1;
const TURNS_PER_SECOND = 0.02;
const BOB_PER_SECOND = 1.1;
const LINE_WIDTH = 0.024;
const NAME_SYMBOLS = '0123456789abcdef';
const BUILD_NOTES = [
  'scaffolded the repository',
  'wrote the first plan',
  'built the data model',
  'shipped the first feature',
  'added sign-in',
  'wired up payments',
  'covered it with tests',
];
const SCALE_NOTES = [
  'split the app into services',
  'opened a public API',
  'added search',
  'launched the mobile app',
  'built the admin console',
  'added billing for teams',
  'moved to several regions',
  'opened a plugin system',
  'onboarded a second team',
  'shipped version 2',
];

interface Agent {
  name: string;
  lobe: number;
  born: number;
  entry: number;
  exit: number;
  orbitStart: number;
  trail: Point[];
  hasArrived: boolean;
  hasReshaped: boolean;
  hasLeft: boolean;
}

interface Ripple {
  at: Point;
  born: number;
}

const nameOf = (): string =>
  Array.from({ length: 3 }, () => NAME_SYMBOLS[Math.floor(Math.random() * NAME_SYMBOLS.length)]).join('');

const curve = (from: Point, bend: Point, to: Point, share: number): Point => ({
  x: (1 - share) ** 2 * from.x + 2 * (1 - share) * share * bend.x + share ** 2 * to.x,
  y: (1 - share) ** 2 * from.y + 2 * (1 - share) * share * bend.y + share ** 2 * to.y,
});

const MARK_SHARE = 0.24;
const MARK_HEIGHT_SHARE = 0.46;
const SHADOW_HEIGHT_SHARE = 0.78;
const FAR_SHARE = 0.52;

export const createHeroScene = (): Scene => {
  const spread = Array.from({ length: MOST_LOBES }, () => 0);
  let reshapes = 0;
  let from: Form = LADDER[0]!;
  let to: Form = LADDER[0]!;
  let morphStarted = -Infinity;
  let layersStarted = LAYER_TONES.map(() => Infinity);
  let seedStarted = Infinity;
  let busyUntil = 0;
  let agents: Agent[] = [];
  let ripples: Ripple[] = [];
  let nextArrival = 0.5;

  return {
    draw: ({ context, width, height, seconds, delta, note, isDark, isStill }) => {
      const theme = themeOf(isDark);
      if (isStill) {
        from = FINISHED_MARK;
        to = FINISHED_MARK;
        nextArrival = Infinity;
      }
      if (seconds - seedStarted >= SEED_SECONDS) {
        reshapes = 0;
        from = LADDER[0]!;
        to = LADDER[0]!;
        morphStarted = -Infinity;
        layersStarted = LAYER_TONES.map(() => Infinity);
        seedStarted = Infinity;
        busyUntil = seconds;
        agents = [];
        nextArrival = seconds + 0.3;
      }
      const seed = smooth(clamp((seconds - seedStarted) / SEED_SECONDS));
      const grown = layersStarted.map(started => smooth(clamp((seconds - started) / MORPH_SECONDS)));
      const share = smooth(clamp((seconds - morphStarted) / MORPH_SECONDS));
      const current = formBetween(from, to, share, seconds);
      const { count } = current.member;
      const loops = loopsOf(current.member);
      const base = (Math.min(width, height) * MARK_SHARE) / reachOf(HOME.shape);
      const depth = grown.reduce((sum, amount) => sum + amount, 0);
      const layers = grown.filter(amount => amount > 0).length;
      const outerScale = LAYER_RATIO ** depth;
      const outerTurn = LAYER_TURN * depth;
      const gain = 1 + (SIZE_GAIN * depth * (1 - seed)) / LAYER_TONES.length;
      const reach = mix(reachOf(from.member.shape), reachOf(to.member.shape), share) * outerScale;
      const unit = ((base * reachOf(HOME.shape)) / reach) * gain;
      const bob = Math.sin(seconds * BOB_PER_SECOND);
      const centre = { x: width / 2, y: height * MARK_HEIGHT_SHARE + bob * base * 0.05 };
      const angle = seconds * TURNS_PER_SECOND * FULL_TURN;
      const outerAngle = angle + outerTurn;
      const outerUnit = unit * outerScale;
      const far = Math.max(width, height) * FAR_SHARE;
      const edge = (direction: number): Point => ({
        x: centre.x + far * Math.cos(direction),
        y: centre.y + far * Math.sin(direction),
      });
      const pushOf = (lobe: number): Point => {
        const loop = loops[lobe]!;
        const length = Math.hypot(loop.x, loop.y) || 1;
        const distance = spread[lobe]! * SPREAD_DISTANCE;

        return { x: (loop.x / length) * distance, y: (loop.y / length) * distance };
      };
      const orbit = (lobe: number, along: number): Point => {
        const point = pointOn(loops[lobe % count]!, along, ORBIT_SCALE);
        const push = pushOf(lobe % count);
        const x = point.x + push.x;
        const y = point.y + push.y;

        return {
          x: centre.x + (x * Math.cos(outerAngle) - y * Math.sin(outerAngle)) * outerUnit,
          y: centre.y + (x * Math.sin(outerAngle) + y * Math.cos(outerAngle)) * outerUnit,
        };
      };

      if (
        seconds >= nextArrival &&
        agents.length < MAX_AGENTS + layers * AGENTS_PER_LAYER &&
        seedStarted === Infinity
      ) {
        const entry = Math.random() * FULL_TURN;
        agents.push({
          name: nameOf(),
          lobe: Math.floor(Math.random() * MOST_LOBES),
          born: seconds,
          entry,
          exit: entry + FULL_TURN * (0.3 + Math.random() * 0.4),
          orbitStart: Math.random() * FULL_TURN,
          trail: [],
          hasArrived: false,
          hasReshaped: false,
          hasLeft: false,
        });
        nextArrival = seconds + (1.6 + Math.random() * 1.4) / (1 + layers * HASTE_PER_LAYER);
      }

      const working = spread.map(() => false);
      for (const agent of agents) {
        const age = seconds - agent.born;
        const dock = orbit(agent.lobe, agent.orbitStart);
        const undock = orbit(agent.lobe, agent.orbitStart + ORBIT_SWEEP);
        const fade = clamp(age / 0.5) * clamp((VISIT_SECONDS - age) / 0.5) * (1 - seed);
        let place: Point;

        if (age < ARRIVE_SECONDS) {
          const start = edge(agent.entry);
          const along = 1 - (1 - age / ARRIVE_SECONDS) ** 3;
          place = curve(start, { x: (start.x + centre.x) / 2, y: dock.y + (start.y - centre.y) * 0.1 }, dock, along);
        } else if (age < ARRIVE_SECONDS + WORK_SECONDS) {
          const worked = (age - ARRIVE_SECONDS) / WORK_SECONDS;
          if (!agent.hasArrived) {
            agent.hasArrived = true;
            note(`agent ${agent.name}  joined and read the plans`);
          }
          if (!agent.hasReshaped && worked > RESHAPES_AFTER_SHARE && seconds > busyUntil && seedStarted === Infinity) {
            agent.hasReshaped = true;
            reshapes += 1;
            busyUntil = seconds + MORPH_SECONDS;
            const layer = reshapes - LADDER.length;
            if (layer < 0) {
              from = to;
              to = LADDER[reshapes]!;
              morphStarted = seconds;
              note(`agent ${agent.name}  ${BUILD_NOTES[reshapes - 1]}`);
            } else if (layer < LAYER_TONES.length) {
              layersStarted[layer] = seconds;
              if (layer === LAYER_TONES.length - 1) busyUntil = seconds + PEAK_HOLD_SECONDS;
              note(`agent ${agent.name}  ${SCALE_NOTES[layer]}`);
            } else {
              seedStarted = seconds;
              note(`agent ${agent.name}  started the next project`);
            }
          }
          working[agent.lobe % count] = true;
          place = orbit(agent.lobe, agent.orbitStart + ORBIT_SWEEP * smooth(worked));
        } else {
          if (!agent.hasLeft) {
            agent.hasLeft = true;
            ripples.push({ at: undock, born: seconds });
            note(`agent ${agent.name}  handed over, ready for the next`);
          }
          const end = edge(agent.exit);
          const along = clamp((age - ARRIVE_SECONDS - WORK_SECONDS) / LEAVE_SECONDS) ** 2.4;
          place = curve(undock, { x: (end.x + centre.x) / 2, y: undock.y + (end.y - centre.y) * 0.1 }, end, along);
        }

        agent.trail.push(place);
        if (agent.trail.length > TRAIL_LENGTH) agent.trail.shift();

        context.lineCap = 'round';
        agent.trail.forEach((point, index) => {
          const previous = agent.trail[index - 1];
          if (!previous) return;
          const strength = index / agent.trail.length;
          context.beginPath();
          context.moveTo(previous.x, previous.y);
          context.lineTo(point.x, point.y);
          context.strokeStyle = paint(CORAL, strength * 0.7 * fade);
          context.lineWidth = 1 + strength * 2.2;
          context.stroke();
        });
      }
      agents = agents.filter(agent => seconds - agent.born < VISIT_SECONDS);
      ripples = ripples.filter(ripple => seconds - ripple.born < RIPPLE_SECONDS);
      spread.forEach((value, lobe) => {
        const goal = working[lobe] ? 1 : 0;
        spread[lobe] = value + clamp((goal - value) * SPREAD_PER_SECOND * delta, -1, 1);
      });

      context.save();
      context.translate(width / 2, height * SHADOW_HEIGHT_SHARE);
      context.scale(base * gain * (0.8 - bob * 0.06), base * 0.1);
      const shadow = context.createRadialGradient(0, 0, 0, 0, 0, 1);
      shadow.addColorStop(0, paint(theme.shadow, theme.shadowStrength * (1 - bob * 0.2)));
      shadow.addColorStop(1, paint(theme.shadow, 0));
      context.fillStyle = shadow;
      context.beginPath();
      context.arc(0, 0, 1, 0, FULL_TURN);
      context.fill();
      context.restore();

      context.save();
      context.translate(centre.x, centre.y);
      context.rotate(angle);

      context.save();
      context.globalAlpha = 1 - seed;
      context.scale(unit * (1 + seed * SEED_SWELL), unit * (1 + seed * SEED_SWELL));
      const glowOf = (lobe: number): number => 0.3 + spread[lobe]! * 0.35;
      for (let layer = LAYER_TONES.length - 1; layer >= 0; layer--) {
        const amount = grown[layer]!;
        if (amount <= 0) continue;
        if (LAYER_RATIO ** (layer + amount) * unit < SMALLEST_DRAWN_PIXELS) break;
        const isOutermost = layer === layers - 1;
        context.save();
        context.rotate(LAYER_TURN * (layer + amount));
        context.scale(LAYER_RATIO ** (layer + amount), LAYER_RATIO ** (layer + amount));
        paintMark(context, current.member, {
          tone: LAYER_TONES[layer]!,
          opacity: clamp(amount / LAYER_APPEARS_BY),
          placeOf: isOutermost ? pushOf : undefined,
          glowOf: isOutermost ? glowOf : undefined,
        });
        context.restore();
      }
      if (unit >= SMALLEST_DRAWN_PIXELS) {
        paintMark(context, current.member, {
          tone: current.tone,
          opacity: current.fill,
          placeOf: layers === 0 ? pushOf : undefined,
          glowOf: layers === 0 ? glowOf : undefined,
        });
        paintLines(context, current.member, {
          tone: current.tone,
          rings: current.rings,
          echo: current.echo,
          width: LINE_WIDTH,
        });
      }
      context.restore();

      if (seed > 0) {
        const first = LADDER[0]!;
        const seedUnit = ((base * reachOf(HOME.shape)) / reachOf(first.member.shape)) * mix(0.12, 1, seed);
        context.globalAlpha = seed;
        context.scale(seedUnit, seedUnit);
        paintLines(context, first.member, { tone: first.tone, rings: first.rings, echo: 0, width: LINE_WIDTH });
      }
      context.restore();

      for (const ripple of ripples) {
        const grown = (seconds - ripple.born) / RIPPLE_SECONDS;
        context.beginPath();
        context.arc(ripple.at.x, ripple.at.y, 8 + grown * base * 0.5, 0, FULL_TURN);
        context.strokeStyle = paint(CORAL, (1 - grown) * 0.6);
        context.lineWidth = 2;
        context.stroke();
      }

      for (const agent of agents) {
        const head = agent.trail.at(-1);
        if (!head) continue;
        const age = seconds - agent.born;
        const fade = clamp(age / 0.5) * clamp((VISIT_SECONDS - age) / 0.5) * (1 - seed);
        context.beginPath();
        context.arc(head.x, head.y, 12, 0, FULL_TURN);
        context.fillStyle = paint(theme.surface, 0.85 * fade);
        context.fill();
        context.beginPath();
        context.arc(head.x, head.y, 5.5, 0, FULL_TURN);
        context.fillStyle = paint(CORAL, fade);
        context.fill();
      }
    },
  };
};
