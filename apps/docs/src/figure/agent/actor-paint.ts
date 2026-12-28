import { type Canvas, edgeFade } from '@/figure/frame/canvas-edge';
import type { Point } from '@/figure/look/point';

import type { ActorState } from './actor-walk';
import { AGENT_SIZES, type AgentSize } from './agent-body';
import { type TagSide, tagPlace } from './name-tag';

export const TRAIL_LENGTH = 28;

export const TETHER_OPACITY = 0.55;

const RIPPLE_MS = 950;
const RIPPLE_REACH = 30;

export type ActorElements = {
  body: SVGGElement | null;
  tagGroup: SVGGElement | null;
  tag: SVGTextElement | null;
  tether: SVGLineElement | null;
  ripple: SVGCircleElement | null;
  trail: Array<SVGLineElement | null>;
};

export type ActorLook = {
  size: AgentSize;
  names?: string[];
  tether?: Point;
  canvas: Canvas;
  sideAt: (stop: number) => TagSide;
};

const moveTo = (element: SVGGElement, { x, y }: Point, opacity: number) => {
  element.setAttribute('transform', `translate(${x} ${y})`);
  element.setAttribute('opacity', `${opacity}`);
};

const paintName = (tag: SVGTextElement, state: ActorState, names: string[], { size, canvas, sideAt }: ActorLook) => {
  const name = names[state.lap % names.length] ?? '';
  const side = sideAt(state.walk ? state.walk.endStop : state.at);
  const place = tagPlace(state.position, side, AGENT_SIZES[size].tag, name, canvas);
  tag.textContent = name;
  tag.setAttribute('x', `${place.x}`);
  tag.setAttribute('y', `${place.y}`);
  tag.setAttribute('text-anchor', place.anchor);
};

const paintTether = (tether: SVGLineElement, { position, alpha }: ActorState) => {
  tether.setAttribute('x2', `${position.x}`);
  tether.setAttribute('y2', `${position.y}`);
  tether.setAttribute('opacity', `${alpha * TETHER_OPACITY}`);
};

const paintTrail = (segments: ActorElements['trail'], { trail, alpha }: ActorState, size: AgentSize) => {
  const thickness = AGENT_SIZES[size].dot / AGENT_SIZES.agent.dot;
  segments.forEach((segment, index) => {
    if (!segment) return;
    const start = trail[index];
    const end = trail[index + 1];
    if (!start || !end) {
      segment.setAttribute('opacity', '0');
      return;
    }
    const strength = (index + 1) / TRAIL_LENGTH;
    segment.setAttribute('x1', `${start.x}`);
    segment.setAttribute('y1', `${start.y}`);
    segment.setAttribute('x2', `${end.x}`);
    segment.setAttribute('y2', `${end.y}`);
    segment.setAttribute('opacity', `${strength * 0.8 * alpha}`);
    segment.setAttribute('stroke-width', `${1 + strength * 3.2 * thickness}`);
  });
};

const paintRipple = (ripple: SVGCircleElement, { rippleAt, ripplePoint }: ActorState, now: number) => {
  const share = (now - rippleAt) / RIPPLE_MS;
  const isRippling = share >= 0 && share < 1;
  ripple.setAttribute('cx', `${ripplePoint.x}`);
  ripple.setAttribute('cy', `${ripplePoint.y}`);
  ripple.setAttribute('r', `${isRippling ? 8 + share * RIPPLE_REACH : 0}`);
  ripple.setAttribute('opacity', `${isRippling ? (1 - share) * 0.6 : 0}`);
};

export const paintActor = (elements: ActorElements, state: ActorState, look: ActorLook, now: number) => {
  const { body, tagGroup, tag, tether, ripple, trail } = elements;
  if (!body) return;
  moveTo(body, state.position, state.alpha);
  if (tagGroup) moveTo(tagGroup, state.position, state.alpha * edgeFade(state.position, look.canvas));
  if (tag && look.names) paintName(tag, state, look.names, look);
  if (tether && look.tether) paintTether(tether, state);
  paintTrail(trail, state, look.size);
  if (ripple) paintRipple(ripple, state, now);
};
