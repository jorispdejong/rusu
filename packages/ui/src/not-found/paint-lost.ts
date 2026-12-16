import { mix } from '#mark/blend.ts';
import { CORAL, CYAN, type Rgb, SEA, type ThemeColours, paint } from '#mark/colour.ts';
import { FULL_TURN, HOME, reachOf } from '#mark/geometry.ts';
import { paintLines } from '#mark/paint-mark.ts';
import type { Stage } from '#not-found/stage.ts';
import type { Agent } from '#not-found/swarm.ts';
import { type Point, clamp } from '#scene/scene.ts';

const RINGS = 9;
const RING_GROWTH = 1.5;
const RING_STRENGTH = 0.3;
const RING_PIXELS = 1.2;
const PAGES = 16;
const PAGE_LINES = [0.8, 1, 0.65, 0.9];
const TAIL_SECONDS = 0.045;
const WAVE_SECONDS = 1.4;

export const paintTunnel = (context: CanvasRenderingContext2D, stage: Stage, depth: number, smallest: number): void => {
  const passed = depth % 1;
  const turns = Math.floor(depth);

  for (let ring = 0; ring < RINGS; ring++) {
    const place = ring + passed;
    const unit = (smallest * RING_GROWTH ** place) / reachOf(HOME.shape);
    const strength = Math.min(place, 1) * (1 - place / RINGS) * RING_STRENGTH;
    context.save();
    context.translate(stage.centre.x, stage.centre.y);
    context.rotate((ring - turns) * 0.35 + depth * 0.12);
    context.scale(unit, unit);
    paintLines(context, HOME, { tone: SEA, rings: strength, echo: 0, width: RING_PIXELS / unit });
    context.restore();
  }
};

export const paintLostPages = (
  context: CanvasRenderingContext2D,
  { width, height, centre }: Stage,
  depth: number,
  { surface, ink }: ThemeColours,
): void => {
  const farthest = Math.hypot(width, height) * 0.6;

  for (let page = 0; page < PAGES; page++) {
    const passed = (depth * 0.22 + page / PAGES) % 1;
    const direction = page * 2.4 + passed * 1.6;
    const reach = passed ** 2 * farthest;
    const size = mix(4, 46, passed ** 1.5);
    context.save();
    context.globalAlpha = Math.min(passed * 4, 1) * clamp((1 - passed) * 5) * 0.8;
    context.translate(centre.x + Math.cos(direction) * reach, centre.y + Math.sin(direction) * reach);
    context.rotate(page + depth * (page % 2 ? 0.7 : -0.5));
    context.beginPath();
    context.roundRect(-size * 0.4, -size * 0.5, size * 0.8, size, size * 0.12);
    context.fillStyle = paint(surface);
    context.fill();
    context.strokeStyle = paint(ink, 0.22);
    context.lineWidth = 1;
    context.stroke();
    context.beginPath();
    PAGE_LINES.forEach((share, line) => {
      const y = size * (-0.28 + line * 0.18);
      context.moveTo(-size * 0.26, y);
      context.lineTo(-size * 0.26 + size * 0.52 * share, y);
    });
    context.lineWidth = Math.max(1, size * 0.05);
    context.stroke();
    context.restore();
  }
};

const paintWave = (
  context: CanvasRenderingContext2D,
  at: Point,
  radius: number,
  width: number,
  colour: string,
): void => {
  context.beginPath();
  context.arc(at.x, at.y, radius, 0, FULL_TURN);
  context.lineWidth = width;
  context.strokeStyle = colour;
  context.stroke();
};

export const paintWaves = (context: CanvasRenderingContext2D, at: Point, age: number, farthest: number): void => {
  const colours: Rgb[] = [CORAL, CYAN, SEA[1]!.colour];
  colours.forEach((colour, order) => {
    const share = clamp((age - order * 0.12) / WAVE_SECONDS);
    if (share <= 0 || share >= 1) return;
    paintWave(context, at, (1 - (1 - share) ** 3) * farthest, mix(26, 1, share), paint(colour, (1 - share) * 0.45));
  });
};

export const hasWaveEnded = (age: number): boolean => age > WAVE_SECONDS * 1.3;

export const paintSwarm = (context: CanvasRenderingContext2D, agents: Agent[], radius: number): void => {
  context.lineCap = 'round';
  context.beginPath();
  for (const { x, y, speedX, speedY } of agents) {
    context.moveTo(x, y);
    context.lineTo(x - speedX * TAIL_SECONDS, y - speedY * TAIL_SECONDS);
  }
  context.strokeStyle = paint(CORAL, 0.35);
  context.lineWidth = radius * 1.3;
  context.stroke();

  context.beginPath();
  for (const { x, y } of agents) {
    context.moveTo(x + radius, y);
    context.arc(x, y, radius, 0, FULL_TURN);
  }
  context.fillStyle = paint(CORAL);
  context.fill();
};

export const paintScout = (
  context: CanvasRenderingContext2D,
  path: Point[],
  name: string,
  { surface }: ThemeColours,
  width: number,
): void => {
  const head = path.at(-1)!;
  path.slice(1).forEach((point, step) => {
    const strength = (step + 1) / path.length;
    context.beginPath();
    context.moveTo(path[step]!.x, path[step]!.y);
    context.lineTo(point.x, point.y);
    context.strokeStyle = paint(CORAL, strength * 0.7);
    context.lineWidth = 1 + strength * 3;
    context.stroke();
  });
  for (const [radius, colour] of [
    [14, paint(surface, 0.9)],
    [7, paint(CORAL)],
  ] as const) {
    context.beginPath();
    context.arc(head.x, head.y, radius, 0, FULL_TURN);
    context.fillStyle = colour;
    context.fill();
  }
  const isNearSide = head.x > width - 60;
  context.font = `500 13px ${getComputedStyle(context.canvas).fontFamily}`;
  context.textAlign = isNearSide ? 'right' : 'left';
  context.fillStyle = paint(CORAL);
  context.fillText(name, head.x + (isNearSide ? -18 : 18), head.y - 12);
};
