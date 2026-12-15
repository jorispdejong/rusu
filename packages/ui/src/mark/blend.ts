import { mixTones } from '#mark/colour.ts';
import type { Form } from '#mark/forms.ts';
import { type Member, mixShapes } from '#mark/geometry.ts';

export const mix = (from: number, to: number, share: number): number => from + (to - from) * share;

const memberBetween = (from: Member, to: Member, share: number): Member => ({
  count: Math.max(from.count, to.count),
  spacing: mix(from.count, to.count, share),
  shape: mixShapes(from.shape, to.shape, share),
});

const breathing = ({ count, spacing, shape }: Member, seconds: number): Member => ({
  count,
  spacing,
  shape: {
    ...shape,
    offset: shape.offset * (1 + Math.sin(seconds * 1.3) * 0.04),
    twist: shape.twist + Math.sin(seconds * 0.9) * 5,
    swing: shape.swing + Math.sin(seconds * 0.7 + 1) * 3,
  },
});

export const formBetween = (from: Form, to: Form, share: number, seconds: number): Form => ({
  member: breathing(memberBetween(from.member, to.member, share), seconds),
  tone: mixTones(from.tone, to.tone, share),
  fill: mix(from.fill, to.fill, share),
  rings: mix(from.rings, to.rings, share),
  echo: mix(from.echo, to.echo, share),
});
