import { type Tone, WHITE, paint } from '#mark/colour.ts';
import { FULL_TURN, type Loop, type Member, loopsOf, turnOf } from '#mark/geometry.ts';

const FAR = 64;
export const SWEEP_FROM = { x: 0.5, y: -0.3 };
export const SWEEP_TO = { x: -0.52, y: -0.42 };
const GLOW_REACH = 1.6;

export interface MarkLook {
  tone: Tone;
  glow?: number;
  opacity?: number;
  opacityOf?: (order: number) => number;
  glowOf?: (order: number) => number;
  placeOf?: (order: number) => { x: number; y: number };
}

export const turned = (point: { x: number; y: number }, angle: number): { x: number; y: number } => ({
  x: point.x * Math.cos(angle) - point.y * Math.sin(angle),
  y: point.x * Math.sin(angle) + point.y * Math.cos(angle),
});

export const outlineOf = (loop: Loop): Path2D => {
  const outline = new Path2D();
  outline.ellipse(loop.x, loop.y, loop.long, loop.short, loop.rotation, 0, FULL_TURN);

  return outline;
};

export const outsideOf = (loop: Loop): Path2D => {
  const outside = new Path2D();
  outside.rect(-FAR, -FAR, FAR * 2, FAR * 2);
  outside.addPath(outlineOf(loop));

  return outside;
};

export const paintMark = (context: CanvasRenderingContext2D, member: Member, look: MarkLook): void => {
  const loops = loopsOf(member);
  const opacity = look.opacity ?? 1;
  if (opacity <= 0) return;

  loops.forEach((loop, order) => {
    const cover = loops[(order + member.count - 1) % member.count]!;
    const turn = turnOf(member, order);
    const from = turned(SWEEP_FROM, turn);
    const to = turned(SWEEP_TO, turn);
    const place = look.placeOf?.(order);
    const glow = look.glowOf?.(order) ?? look.glow ?? 0.3;

    context.save();
    context.globalAlpha *= opacity * (look.opacityOf?.(order) ?? 1);
    if (place) context.translate(place.x, place.y);
    context.clip(outsideOf(cover), 'evenodd');
    context.clip(outlineOf(loop));

    const sweep = context.createLinearGradient(from.x, from.y, to.x, to.y);
    for (const stop of look.tone) sweep.addColorStop(stop.at, paint(stop.colour));
    context.fillStyle = sweep;
    context.fillRect(-FAR, -FAR, FAR * 2, FAR * 2);

    if (glow > 0) {
      context.translate(cover.x, cover.y);
      context.rotate(cover.rotation);
      context.scale(cover.long, cover.short);
      const shine = context.createRadialGradient(0, 0, 0, 0, 0, GLOW_REACH);
      shine.addColorStop(0.625, paint(WHITE, glow));
      shine.addColorStop(0.7, paint(WHITE, glow * 0.6));
      shine.addColorStop(0.875, paint(WHITE, 0));
      context.fillStyle = shine;
      context.fillRect(-FAR, -FAR, FAR * 2, FAR * 2);
    }
    context.restore();
  });
};

const ECHO_SCALES = [0.8, 0.6, 0.4, 0.2];

export interface LineLook {
  tone: Tone;
  rings: number;
  echo: number;
  width: number;
}

export const paintLines = (context: CanvasRenderingContext2D, member: Member, look: LineLook): void => {
  if (look.rings <= 0 && look.echo <= 0) return;
  const loops = loopsOf(member);

  loops.forEach((loop, order) => {
    const cover = loops[(order + member.count - 1) % member.count]!;
    const turn = turnOf(member, order);
    const from = turned(SWEEP_FROM, turn);
    const to = turned(SWEEP_TO, turn);
    const sweep = context.createLinearGradient(from.x, from.y, to.x, to.y);
    sweep.addColorStop(0, paint(look.tone[1]!.colour));
    sweep.addColorStop(0.6, paint(look.tone[2]!.colour));
    sweep.addColorStop(1, paint(look.tone[3]!.colour));

    context.save();
    context.strokeStyle = sweep;
    context.lineWidth = look.width;
    if (look.rings > 0) {
      context.globalAlpha *= look.rings;
      context.stroke(outlineOf(loop));
    }
    context.restore();

    if (look.echo <= 0) return;
    context.save();
    context.strokeStyle = sweep;
    context.lineWidth = look.width;
    context.globalAlpha *= look.echo;
    context.clip(outsideOf(cover), 'evenodd');
    context.clip(outlineOf(loop));
    for (const scale of ECHO_SCALES) {
      context.beginPath();
      context.ellipse(loop.x, loop.y, loop.long * scale, loop.short * scale, loop.rotation, 0, FULL_TURN);
      context.stroke();
    }
    context.restore();
  });
};
