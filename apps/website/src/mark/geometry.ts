export const FULL_TURN = Math.PI * 2;

const DEGREE = Math.PI / 180;
const UPRIGHT_DEGREES = -90;
const EDGE_SAMPLES = 360;

export interface Shape {
  offset: number;
  swing: number;
  long: number;
  short: number;
  twist: number;
}

export interface Member {
  shape: Shape;
  count: number;
  spacing?: number;
}

export const turnOf = (member: Member, order: number): number => (order / (member.spacing ?? member.count)) * FULL_TURN;

export interface Loop {
  x: number;
  y: number;
  long: number;
  short: number;
  rotation: number;
}

export const HOME: Member = { shape: { offset: 0.337, swing: -5.7, long: 0.628, short: 0.509, twist: 15 }, count: 4 };

export const loopsOf = (member: Member): Loop[] =>
  Array.from({ length: member.count }, (_, order) => {
    const { shape } = member;
    const turn = turnOf(member, order);
    const direction = (UPRIGHT_DEGREES + shape.swing) * DEGREE + turn;

    return {
      x: shape.offset * Math.cos(direction),
      y: shape.offset * Math.sin(direction),
      long: shape.long,
      short: shape.short,
      rotation: (UPRIGHT_DEGREES + shape.twist) * DEGREE + turn,
    };
  });

export const reachOf = (shape: Shape): number => shape.offset + shape.long;

const mix = (from: number, to: number, share: number): number => from + (to - from) * share;

export const mixShapes = (from: Shape, to: Shape, share: number): Shape => ({
  offset: mix(from.offset, to.offset, share),
  swing: mix(from.swing, to.swing, share),
  long: mix(from.long, to.long, share),
  short: mix(from.short, to.short, share),
  twist: mix(from.twist, to.twist, share),
});

export const pointOn = (loop: Loop, angle: number, scale = 1): { x: number; y: number } => {
  const along = loop.long * scale * Math.cos(angle);
  const across = loop.short * scale * Math.sin(angle);

  return {
    x: loop.x + along * Math.cos(loop.rotation) - across * Math.sin(loop.rotation),
    y: loop.y + along * Math.sin(loop.rotation) + across * Math.cos(loop.rotation),
  };
};

const holds = (loop: Loop, x: number, y: number): boolean => {
  const fromCentreX = x - loop.x;
  const fromCentreY = y - loop.y;
  const along = fromCentreX * Math.cos(loop.rotation) + fromCentreY * Math.sin(loop.rotation);
  const across = -fromCentreX * Math.sin(loop.rotation) + fromCentreY * Math.cos(loop.rotation);

  return (along / loop.long) ** 2 + (across / loop.short) ** 2 <= 1 + 1e-9;
};

export const openCentreOf = (member: Member): number => {
  const loops = loopsOf(member);
  let nearest = Infinity;

  for (const loop of loops) {
    for (let sample = 0; sample < EDGE_SAMPLES; sample++) {
      const point = pointOn(loop, (sample / EDGE_SAMPLES) * FULL_TURN);
      if (loops.every(other => other === loop || holds(other, point.x, point.y))) {
        nearest = Math.min(nearest, Math.hypot(point.x, point.y));
      }
    }
  }

  return nearest;
};
