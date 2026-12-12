import { foldedOf } from '@/heroes/folded';
import { CODE_FONT, DEEP, EMBER, SEA, TIDE, type Tone, paint, themeOf } from '@/mark/colour';
import { familyOf } from '@/mark/family';
import { FULL_TURN, type Member, mixShapes, reachOf } from '@/mark/geometry';
import { paintMark } from '@/mark/paint-mark';
import { type Frame, type Point, type Scene, clamp, overshoot, smooth } from '@/scene/scene';

const FAMILY_SEED = 23;
const FAMILY_SIZE = 40;
const FOLDERS = ['recipes', 'billing-api', 'thesis', 'home-lab', 'game-jam', 'blog', 'notes', 'shop', 'atlas', 'zine'];
const TONES: Tone[] = [SEA, SEA, SEA, DEEP, TIDE, EMBER];
const MAX_PLANTS = 15;
const PLANT_EVERY_SECONDS = 1.3;
const GROW_SECONDS = 0.9;
const UNFURL_SECONDS = 1.3;
const WILT_SECONDS = 0.5;
const LABEL_SECONDS = 2.2;
const PLACING_ATTEMPTS = 24;
const NARROW_WIDTH = 760;
const POINTER_REACH = 170;

interface Plant {
  at: Point;
  size: number;
  member: Member;
  tone: Tone;
  folder: string;
  born: number;
  wiltsAt: number | null;
  spin: number;
  turn: number;
}

const isOpenGround = ({ x, y }: Point, { width, height }: Frame): boolean => {
  if (width < NARROW_WIDTH) return y < height * 0.24 || y > height * 0.76;

  return Math.abs(x - width / 2) > Math.min(width * 0.3, 450) || y < height * 0.16 || y > height * 0.86;
};

export const createGardenScene = (): Scene => {
  const family = familyOf(FAMILY_SEED, FAMILY_SIZE);
  let plants: Plant[] = [];
  let planted = 0;
  let nextPlanting = 0.2;

  const plant = (at: Point, size: number, seconds: number) => {
    plants.push({
      at,
      size,
      member: family[planted % family.length]!,
      tone: TONES[planted % TONES.length]!,
      folder: FOLDERS[planted % FOLDERS.length]!,
      born: seconds,
      wiltsAt: null,
      spin: (Math.random() - 0.5) * 0.5,
      turn: Math.random() * FULL_TURN,
    });
    planted += 1;
    const standing = plants.filter(each => each.wiltsAt === null);
    if (standing.length > MAX_PLANTS) standing[0]!.wiltsAt = seconds;
  };

  const findGround = (frame: Frame): { at: Point; size: number } | null => {
    for (let attempt = 0; attempt < PLACING_ATTEMPTS; attempt++) {
      const size = 30 + Math.random() * (frame.width < NARROW_WIDTH ? 22 : 52);
      const at = {
        x: size + Math.random() * (frame.width - size * 2),
        y: size + Math.random() * (frame.height - size * 2),
      };
      const isFree = plants.every(each => Math.hypot(each.at.x - at.x, each.at.y - at.y) > (each.size + size) * 1.15);
      if (isFree && isOpenGround(at, frame)) return { at, size };
    }

    return null;
  };

  return {
    draw: frame => {
      const { context, seconds, delta, pointer, isDark } = frame;
      const theme = themeOf(isDark);

      if (seconds >= nextPlanting) {
        const ground = findGround(frame);
        if (ground) plant(ground.at, ground.size, seconds);
        nextPlanting = seconds + PLANT_EVERY_SECONDS * (planted < 8 ? 0.35 : 1);
      }
      plants = plants.filter(each => each.wiltsAt === null || seconds - each.wiltsAt < WILT_SECONDS);

      for (const each of plants) {
        const age = seconds - each.born;
        const wilt = each.wiltsAt === null ? 1 : 1 - smooth(clamp((seconds - each.wiltsAt) / WILT_SECONDS));
        const near = pointer ? clamp(1 - Math.hypot(pointer.x - each.at.x, pointer.y - each.at.y) / POINTER_REACH) : 0;
        const grown = overshoot(clamp(age / GROW_SECONDS)) * wilt * (1 + near * 0.14);
        const member = {
          count: each.member.count,
          shape: mixShapes(foldedOf(each.member.shape), each.member.shape, smooth(clamp(age / UNFURL_SECONDS))),
        };
        each.turn += (each.spin + near * 1.6) * delta;
        if (grown <= 0) continue;

        context.save();
        context.translate(each.at.x, each.at.y);
        context.rotate(each.turn);
        const unit = (each.size * grown) / reachOf(each.member.shape);
        context.scale(unit, unit);
        paintMark(context, member, { tone: each.tone });
        context.restore();

        const label = clamp(age / 0.3) * (1 - clamp((age - LABEL_SECONDS) / 0.8)) * wilt;
        if (label <= 0) continue;
        context.font = `500 12px ${CODE_FONT}`;
        context.textAlign = 'center';
        context.fillStyle = paint(theme.ink, label * 0.75);
        context.fillText(`~/${each.folder} rusu init`, each.at.x, each.at.y + each.size + 22);
      }
    },
    press: (point, { seconds }) => plant(point, 58, seconds),
  };
};
