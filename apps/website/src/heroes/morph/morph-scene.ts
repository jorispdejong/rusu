import { formBetween, mix } from '@/heroes/morph/blend';
import { FORMS, type Form, formAfter } from '@/heroes/morph/forms';
import { paint, themeOf } from '@/mark/colour';
import { FULL_TURN, HOME, reachOf } from '@/mark/geometry';
import { paintLines, paintMark } from '@/mark/paint-mark';
import { type Scene, clamp, smooth } from '@/scene/scene';

const HOLD_SECONDS = 3;
const MORPH_SECONDS = 2;
const STAGE_SECONDS = HOLD_SECONDS + MORPH_SECONDS;
const TURNS_PER_SECOND = 0.02;
const TURNS_PER_STAGE = 0.2;
const BOB_PER_SECOND = 1.1;
const MARK_SHARE_OF_STAGE = 0.34;
const MARK_HEIGHT_SHARE = 0.44;
const SHADOW_HEIGHT_SHARE = 0.88;
const LINE_WIDTH = 0.024;

export const createMorphScene = (): Scene => {
  let skippedSeconds = 0;
  let reached = 0;
  let from: Form = FORMS[0]!;
  let to: Form = formAfter(from);

  const stageAt = (seconds: number) => {
    const clock = seconds + skippedSeconds;
    const stage = Math.floor(clock / STAGE_SECONDS);

    return { stage, within: clock - stage * STAGE_SECONDS };
  };

  return {
    draw: ({ context, width, height, seconds, isDark }) => {
      const { stage, within } = stageAt(seconds);
      const share = smooth(clamp((within - HOLD_SECONDS) / MORPH_SECONDS));
      while (reached < stage) {
        reached += 1;
        from = to;
        to = formAfter(from);
      }
      const current = formBetween(from, to, share, seconds);
      const reach = mix(reachOf(from.member.shape), reachOf(to.member.shape), share);
      const base = (Math.min(width, height) * MARK_SHARE_OF_STAGE) / reachOf(HOME.shape);
      const unit = (base * reachOf(HOME.shape)) / reach;
      const bob = Math.sin(seconds * BOB_PER_SECOND);
      const theme = themeOf(isDark);

      context.save();
      context.translate(width / 2, height * SHADOW_HEIGHT_SHARE);
      context.scale(base * (0.8 - bob * 0.06), base * 0.1);
      const shadow = context.createRadialGradient(0, 0, 0, 0, 0, 1);
      shadow.addColorStop(0, paint(theme.shadow, theme.shadowStrength * (1 - bob * 0.2)));
      shadow.addColorStop(1, paint(theme.shadow, 0));
      context.fillStyle = shadow;
      context.beginPath();
      context.arc(0, 0, 1, 0, FULL_TURN);
      context.fill();
      context.restore();

      context.save();
      context.translate(width / 2, height * MARK_HEIGHT_SHARE + bob * base * 0.05);
      context.rotate((seconds * TURNS_PER_SECOND + (stage + share) * TURNS_PER_STAGE) * FULL_TURN);
      context.scale(unit, unit);
      paintMark(context, current.member, { tone: current.tone, opacity: current.fill });
      paintLines(context, current.member, {
        tone: current.tone,
        rings: current.rings,
        echo: current.echo,
        width: LINE_WIDTH,
      });
      context.restore();
    },
    press: (_point, { seconds }) => {
      const { within } = stageAt(seconds);
      if (within < HOLD_SECONDS) skippedSeconds += HOLD_SECONDS - within;
    },
  };
};
