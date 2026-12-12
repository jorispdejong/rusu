import { DEEP, SEA, TIDE, type Tone, paint, themeOf } from '@/mark/colour';
import { FULL_TURN, HOME, openCentreOf, reachOf } from '@/mark/geometry';
import { paintMark } from '@/mark/paint-mark';
import { type Scene, clamp } from '@/scene/scene';

const TONES: Tone[] = [SEA, DEEP, SEA, TIDE];
const LEVELS_PER_SECOND = 0.3;
const TURN_PER_LEVEL = 0.62;
const DRIFT_PER_SECOND = 0.05;
const FIT_IN_CENTRE = 0.96;
const LEVELS_BEHIND = 3;
const LEVELS_AHEAD = 8;
const FADE_FROM_LEVEL = 5;
const FRONT_LEVEL_SHARE = 0.47;
const POINTER_PULL = 0.05;

export const createTunnelScene = (): Scene => {
  const reach = reachOf(HOME.shape);
  const ratio = (openCentreOf(HOME) / reach) * FIT_IN_CENTRE;
  const lean = { x: 0, y: 0 };

  return {
    draw: ({ context, width, height, seconds, delta, pointer, isDark }) => {
      const travelled = seconds * LEVELS_PER_SECOND;
      const nearest = Math.floor(travelled);
      const radius = Math.min(width, height) / 2;
      const target = pointer
        ? { x: (pointer.x - width / 2) * POINTER_PULL, y: (pointer.y - height / 2) * POINTER_PULL }
        : { x: 0, y: 0 };
      lean.x += (target.x - lean.x) * clamp(delta * 3);
      lean.y += (target.y - lean.y) * clamp(delta * 3);

      context.save();
      context.beginPath();
      context.arc(width / 2, height / 2, radius, 0, FULL_TURN);
      context.clip();

      for (let level = nearest - LEVELS_BEHIND; level <= nearest + LEVELS_AHEAD; level++) {
        const depth = level - travelled;
        const unit = (radius * 2 * FRONT_LEVEL_SHARE * ratio ** depth) / reach;
        const direction = level % 2 === 0 ? 1 : -1;

        context.save();
        context.globalAlpha = clamp((LEVELS_AHEAD - depth) / (LEVELS_AHEAD - FADE_FROM_LEVEL));
        context.translate(width / 2 + lean.x * (1 + depth), height / 2 + lean.y * (1 + depth));
        context.rotate(level * TURN_PER_LEVEL + seconds * DRIFT_PER_SECOND * direction);
        context.scale(unit, unit);
        paintMark(context, HOME, { tone: TONES[((level % TONES.length) + TONES.length) % TONES.length]! });
        context.restore();
      }

      const ground = themeOf(isDark).ground;
      const rim = context.createRadialGradient(width / 2, height / 2, radius * 0.72, width / 2, height / 2, radius);
      rim.addColorStop(0, paint(ground, 0));
      rim.addColorStop(1, paint(ground, 1));
      context.fillStyle = rim;
      context.fillRect(0, 0, width, height);
      context.restore();
    },
  };
};
