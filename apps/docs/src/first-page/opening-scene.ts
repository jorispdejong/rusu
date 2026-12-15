import { formBetween, mix } from '@rusu/ui/mark/blend';
import { CORAL, paint, themeOf } from '@rusu/ui/mark/colour';
import type { Form } from '@rusu/ui/mark/forms';
import { FULL_TURN, loopsOf, reachOf } from '@rusu/ui/mark/geometry';
import { paintContours } from '@rusu/ui/mark/paint-contours';
import { paintLines, paintMark } from '@rusu/ui/mark/paint-mark';
import { type Point, type Scene, clamp } from '@rusu/ui/scene/scene';

import { FORMS } from './opening-forms';
import {
  ARRIVE_SECONDS,
  type Counts,
  LEAVE_SECONDS,
  MOVE_SECONDS,
  OPENED_AT,
  ROUND_SECONDS,
  type Visit,
  opennessOf,
  rearrangedAt,
  visitsOf,
} from './opening-timeline';

const MARK_SHARE = 0.25;
const MARK_HEIGHT_SHARE = 0.46;
const FAR_SHARE = 0.56;
const PULL_DISTANCE = 0.4;
const OPENED_SCALE = 0.88;
const OPENED_FILL = 0.1;
const TURNS_PER_SECOND = -0.014;
const CONTOUR_WIDTH = 0.013;
const PLACE_WIDTH = 0.008;
const PLACE_STRENGTH = 0.3;
const GRIP_SHARE = 0.9;
const ARRIVAL_BEND = 0.5;
const TRAIL_SECONDS = 0.5;
const TRAIL_STEPS = 18;
const FADE_SECONDS = 0.4;
const HALO_PIXELS = 12;
const AGENT_PIXELS = 5.5;

const formAt = (round: number): Form => FORMS[round % FORMS.length]!;

const polar = (direction: number, distance: number): Point => ({
  x: Math.cos(direction) * distance,
  y: Math.sin(direction) * distance,
});

export const createOpeningScene = (): Scene => ({
  draw: ({ context, width, height, seconds, isDark, isStill }) => {
    const round = isStill ? 0 : Math.floor(seconds / ROUND_SECONDS);
    const now = isStill ? OPENED_AT : seconds % ROUND_SECONDS;
    const before = formAt(round);
    const after = formAt(round + 1);
    const counts: Counts = { before: before.member.count, after: after.member.count };
    const centre = { x: width / 2, y: height * MARK_HEIGHT_SHARE };
    const size = Math.min(width, height);

    const momentAt = (time: number) => {
      const share = rearrangedAt(time);
      const current = formBetween(
        share === 1 ? after : before,
        share === 0 ? before : after,
        share,
        round * ROUND_SECONDS + time,
      );
      const { member } = current;
      const openness = Array.from({ length: member.count }, (_, lobe) => opennessOf(lobe, time, counts));
      const opened = openness.reduce((sum, amount) => sum + amount, 0) / member.count;

      return {
        current,
        share,
        openness,
        opened,
        loops: loopsOf(member),
        unit: ((size * MARK_SHARE) / reachOf(member.shape)) * mix(1, OPENED_SCALE, opened),
        angle: (round * ROUND_SECONDS + time) * TURNS_PER_SECOND * FULL_TURN,
      };
    };

    const moment = momentAt(now);
    const { current, loops, openness, opened, share, unit, angle } = moment;
    const placeOf = (lobe: number): Point => {
      const loop = loops[lobe]!;

      return polar(Math.atan2(loop.y, loop.x), openness[lobe]! * PULL_DISTANCE);
    };
    const presenceOf = (lobe: number): number => (lobe < counts.after || share === 0 ? 1 : 1 - share);

    context.save();
    context.translate(centre.x, centre.y);
    context.rotate(angle);
    context.scale(unit, unit);
    paintLines(context, current.member, {
      tone: current.tone,
      rings: opened * PLACE_STRENGTH,
      echo: 0,
      width: PLACE_WIDTH,
    });
    paintMark(context, current.member, {
      tone: current.tone,
      opacityOf: lobe => presenceOf(lobe) * mix(1, OPENED_FILL, openness[lobe]!),
      placeOf,
    });
    paintContours(context, current.member, {
      tone: current.tone,
      width: CONTOUR_WIDTH,
      opacityOf: lobe => presenceOf(lobe) * openness[lobe]!,
      placeOf,
    });
    context.restore();
    if (isStill) return;

    const gripAt = (visit: Visit, time: number): { at: Point; direction: number } => {
      const then = momentAt(time);
      const loop = then.loops[visit.lobe]!;
      const direction = Math.atan2(loop.y, loop.x) + then.angle;
      const reach = reachOf(then.current.member.shape) * GRIP_SHARE + then.openness[visit.lobe]! * PULL_DISTANCE;
      const point = polar(direction, reach * then.unit);

      return { at: { x: centre.x + point.x, y: centre.y + point.y }, direction };
    };
    const awayFrom = (visit: Visit, time: number, side: number, share: number): Point => {
      const { at, direction } = gripAt(visit, time);
      const bent = polar(direction + side * ARRIVAL_BEND * share, size * FAR_SHARE);

      return { x: mix(at.x, centre.x + bent.x, share), y: mix(at.y, centre.y + bent.y, share) };
    };
    const agentAt = (visit: Visit, time: number): Point => {
      const age = time - visit.startsAt;
      if (age < 0) return awayFrom(visit, visit.startsAt, 1, clamp(-age / ARRIVE_SECONDS) ** 2);
      if (age <= MOVE_SECONDS) return gripAt(visit, time).at;

      return awayFrom(visit, visit.startsAt + MOVE_SECONDS, -1, clamp((age - MOVE_SECONDS) / LEAVE_SECONDS) ** 2);
    };

    const { surface } = themeOf(isDark);
    for (const visit of visitsOf(counts)) {
      const arrives = visit.startsAt - ARRIVE_SECONDS;
      const leaves = visit.startsAt + MOVE_SECONDS + LEAVE_SECONDS;
      if (now < arrives || now > leaves) continue;
      const fade = clamp((now - arrives) / FADE_SECONDS) * clamp((leaves - now) / FADE_SECONDS);
      const trail = Array.from({ length: TRAIL_STEPS + 1 }, (_, step) =>
        agentAt(visit, Math.max(arrives, now - TRAIL_SECONDS * (1 - step / TRAIL_STEPS))),
      );

      context.lineCap = 'round';
      trail.slice(1).forEach((point, step) => {
        const previous = trail[step]!;
        const strength = (step + 1) / TRAIL_STEPS;
        context.beginPath();
        context.moveTo(previous.x, previous.y);
        context.lineTo(point.x, point.y);
        context.strokeStyle = paint(CORAL, strength * 0.7 * fade);
        context.lineWidth = 1 + strength * 2;
        context.stroke();
      });

      const head = trail.at(-1)!;
      for (const [radius, colour] of [
        [HALO_PIXELS, paint(surface, 0.85 * fade)],
        [AGENT_PIXELS, paint(CORAL, fade)],
      ] as const) {
        context.beginPath();
        context.arc(head.x, head.y, radius, 0, FULL_TURN);
        context.fillStyle = colour;
        context.fill();
      }
    }
  },
});
