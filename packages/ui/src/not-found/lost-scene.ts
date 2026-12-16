import { formBetween, mix } from '#mark/blend.ts';
import { SEA, themeOf } from '#mark/colour.ts';
import { type Form, form } from '#mark/forms.ts';
import { loopsOf, reachOf } from '#mark/geometry.ts';
import { paintContours } from '#mark/paint-contours.ts';
import { paintMark } from '#mark/paint-mark.ts';
import { type Formation, numberOf, shrugOf } from '#not-found/formations.ts';
import type { LostControl } from '#not-found/lost-control.ts';
import {
  hasWaveEnded,
  paintLostPages,
  paintScout,
  paintSwarm,
  paintTunnel,
  paintWaves,
} from '#not-found/paint-lost.ts';
import { LAST_SEARCH, SCOUTS, agentsAt, remarkAt } from '#not-found/search.ts';
import { type Stage, formationScale, stageOf } from '#not-found/stage.ts';
import { type Agent, blastSwarm, moveSwarm, resized, settleSwarm } from '#not-found/swarm.ts';
import { type Frame, type Point, type Scene, smooth } from '#scene/scene.ts';

const ROUND_SECONDS = 15;
const WANDER_FROM = 11.5;
const REMARK_SECONDS = 3.2;
const BREAK_SECONDS = 1.5;
const BREAK_DISTANCE = 1.1;
const SHAKE_SECONDS = 0.6;
const SHAKE_PIXELS = 14;
const MARK_SHARE = 0.4;
const FACE_SHARE = 0.27;
const TUNNEL_SPEED = 0.22;
const SCOUT_TAIL = 22;

const FORMS: Form[] = [
  form(4, [0.337, -5.7, 0.628, 0.509, 15], SEA),
  form(5, [0.4, 12, 0.58, 0.38, 42], SEA),
  form(6, [0.42, 14, 0.56, 0.34, 46], SEA),
  form(3, [0.34, 8, 0.6, 0.46, 34], SEA),
];

interface Wave {
  at: Point;
  age: number;
}

const formationAt = (level: number): Formation => {
  const count = agentsAt(level) - SCOUTS.length;

  return level === LAST_SEARCH ? shrugOf(count) : numberOf(count);
};

const scoutAt = (order: number, seconds: number, { width, height }: Stage): Point => ({
  x: width * (0.5 + 0.44 * Math.sin(seconds * (0.43 + order * 0.07) + order * 2.1)),
  y: height * (0.42 + 0.36 * Math.sin(seconds * (0.71 - order * 0.09) + order * 1.3)),
});

export const createLostScene = (control: LostControl, address: string): Scene => {
  let level = control.level();
  let before = level;
  let formation = formationAt(level);
  let agents: Agent[] = [];
  let waves: Wave[] = [];
  let sinceChange = Infinity;
  let roundStart = 0;
  let depth = 0;
  let remarkTurn = -1;
  let remarkFrom = 0;
  let handled = control.blasts().length;

  const changeLevel = (seconds: number): void => {
    before = level;
    level = control.level();
    formation = formationAt(level);
    sinceChange = 0;
    roundStart = seconds;
    remarkFrom = seconds;
    remarkTurn = -1;
  };

  const paintZero = ({ context, seconds, isStill }: Frame, stage: Stage): void => {
    const share = isStill ? 1 : smooth(Math.min(sinceChange / BREAK_SECONDS, 1));
    const { member, tone } = formBetween(FORMS[before]!, FORMS[level]!, share, isStill ? 0 : seconds);
    const apart = Math.sin(share * Math.PI);
    const size = mix(
      before === LAST_SEARCH ? FACE_SHARE : MARK_SHARE,
      level === LAST_SEARCH ? FACE_SHARE : MARK_SHARE,
      share,
    );
    const unit = (formationScale(stage, formation.width) * size) / reachOf(member.shape);
    const loops = loopsOf(member);
    const placeOf = (lobe: number): Point => {
      const loop = loops[lobe]!;
      const away = (apart * BREAK_DISTANCE) / Math.hypot(loop.x, loop.y);

      return { x: loop.x * away, y: loop.y * away };
    };
    const lobesAfter = FORMS[level]!.member.count;
    const presenceOf = (lobe: number): number => (lobe < lobesAfter ? 1 : 1 - share);

    context.save();
    context.translate(stage.centre.x, stage.centre.y);
    context.rotate(isStill ? 0 : -seconds * 0.25 - share * Math.PI * 2);
    context.scale(unit, unit);
    paintMark(context, member, { tone, opacityOf: lobe => presenceOf(lobe) * (1 - apart * 0.85), placeOf });
    if (apart > 0.01)
      paintContours(context, member, { tone, width: 0.014, opacityOf: lobe => presenceOf(lobe) * apart, placeOf });
    context.restore();
  };

  return {
    draw: frame => {
      const { context, width, height, seconds, delta, isDark, isStill, note } = frame;
      const stage = stageOf(width, height);
      const theme = themeOf(isDark);
      if (control.level() !== level) changeLevel(seconds);
      agents = resized(agents, formation.points.length, stage);

      const round = (seconds - roundStart) % ROUND_SECONDS;
      const moment = {
        stage,
        formation,
        seconds: isStill ? 0 : seconds,
        delta,
        isWandering: round > WANDER_FROM && level !== LAST_SEARCH,
        pointer: control.pointer(),
      };
      if (isStill) settleSwarm(agents, moment);
      else {
        for (const blast of control.blasts().slice(handled)) {
          blastSwarm(agents, blast ?? stage.centre, blast === null);
          waves.push({ at: blast ?? stage.centre, age: 0 });
        }
        moveSwarm(agents, moment);
      }
      handled = control.blasts().length;

      sinceChange += delta;
      depth += isStill ? 0 : delta * TUNNEL_SPEED * (1 + level * 0.8) * (1 + 8 * Math.max(0, 1 - sinceChange));
      waves = waves.map(wave => ({ ...wave, age: wave.age + delta })).filter(wave => !hasWaveEnded(wave.age));

      const turn = Math.floor((seconds - remarkFrom) / REMARK_SECONDS);
      if (turn !== remarkTurn) {
        remarkTurn = turn;
        note(remarkAt(level, isStill ? 0 : turn, address));
      }

      const shake = isStill ? 0 : Math.max(0, 1 - sinceChange / SHAKE_SECONDS) ** 2 * SHAKE_PIXELS;
      const scale = formationScale(stage, formation.width);
      context.save();
      context.translate(Math.sin(seconds * 71) * shake, Math.cos(seconds * 57) * shake);
      paintTunnel(context, stage, depth + 0.5, scale * 0.3);
      paintLostPages(context, stage, depth / TUNNEL_SPEED / 4 + 3, theme);
      for (const wave of waves) paintWaves(context, wave.at, wave.age, Math.max(width, height));
      paintZero(frame, stage);
      paintSwarm(context, agents, Math.max(1.3, (scale * 0.0135) / 2 ** (level * 0.32)));
      SCOUTS.forEach((name, order) => {
        const now = isStill ? 8 : seconds;
        const path = Array.from({ length: SCOUT_TAIL }, (_, step) =>
          scoutAt(order, now - (SCOUT_TAIL - 1 - step) * 0.035, stage),
        );
        paintScout(context, path, name, theme, width);
      });
      context.restore();
    },
  };
};
