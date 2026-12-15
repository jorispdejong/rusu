import { type Tone, paint } from '#mark/colour.ts';
import { FULL_TURN, type Member, loopsOf, turnOf } from '#mark/geometry.ts';
import { SWEEP_FROM, SWEEP_TO, outlineOf, outsideOf, turned } from '#mark/paint-mark.ts';

const CONTOUR_STEP = 0.15;
const CONTOUR_COUNT = 9;

export interface ContourLook {
  tone: Tone;
  width: number;
  opacityOf: (order: number) => number;
  placeOf: (order: number) => { x: number; y: number };
}

export const paintContours = (context: CanvasRenderingContext2D, member: Member, look: ContourLook): void => {
  const loops = loopsOf(member);

  loops.forEach((loop, order) => {
    const opacity = look.opacityOf(order);
    if (opacity <= 0) return;
    const cover = loops[(order + member.count - 1) % member.count]!;
    const turn = turnOf(member, order);
    const from = turned(SWEEP_FROM, turn);
    const to = turned(SWEEP_TO, turn);
    const place = look.placeOf(order);
    const sweep = context.createLinearGradient(from.x, from.y, to.x, to.y);
    for (const stop of look.tone) sweep.addColorStop(stop.at, paint(stop.colour));

    context.save();
    context.globalAlpha *= opacity;
    context.translate(place.x, place.y);
    context.clip(outsideOf(cover), 'evenodd');
    context.clip(outlineOf(loop));
    context.strokeStyle = sweep;
    context.lineWidth = look.width * 2;
    context.stroke(outlineOf(loop));
    context.lineWidth = look.width;
    for (let step = 0; step < CONTOUR_COUNT; step++) {
      const scale = 1 + step * CONTOUR_STEP;
      context.beginPath();
      context.ellipse(cover.x, cover.y, cover.long * scale, cover.short * scale, cover.rotation, 0, FULL_TURN);
      context.stroke();
    }
    context.restore();
  });
};
