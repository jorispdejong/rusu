import type { Canvas } from '@/figure/frame/canvas-edge';
import type { Point } from '@/figure/look/point';
import { monoWidth } from '@/figure/look/text-width';

export const TAG_SIZE = 12;

const EDGE_ROOM = 6;
const CAP_HEIGHT = 9;
const BELOW_DROP = 13;

export type TagSide = 'right' | 'left' | 'above' | 'below';

export type TagPlace = { x: number; y: number; anchor: 'start' | 'middle' | 'end' };

const placeOn = (side: TagSide, offset: number): TagPlace => {
  if (side === 'left') return { x: -offset, y: -offset, anchor: 'end' };
  if (side === 'above') return { x: 0, y: -offset - 7, anchor: 'middle' };
  if (side === 'below') return { x: 0, y: offset + BELOW_DROP + 7, anchor: 'middle' };
  return { x: offset, y: -offset, anchor: 'start' };
};

const keptAcross = (place: TagPlace, agent: Point, width: number, canvas: Canvas): TagPlace => {
  if (place.anchor === 'start' && agent.x + place.x + width > canvas.width - EDGE_ROOM)
    return { ...place, x: -place.x, anchor: 'end' };
  if (place.anchor === 'end' && agent.x + place.x - width < EDGE_ROOM)
    return { ...place, x: -place.x, anchor: 'start' };
  if (place.anchor !== 'middle') return place;
  const least = EDGE_ROOM + width / 2 - agent.x;
  const most = canvas.width - EDGE_ROOM - width / 2 - agent.x;
  return { ...place, x: Math.min(Math.max(place.x, least), most) };
};

const keptUpright = (place: TagPlace, agent: Point, offset: number, canvas: Canvas): TagPlace => {
  if (agent.y + place.y - CAP_HEIGHT < EDGE_ROOM) return { ...place, y: offset + BELOW_DROP };
  if (agent.y + place.y > canvas.height - EDGE_ROOM) return { ...place, y: -offset };
  return place;
};

export const tagPlace = (agent: Point, side: TagSide, offset: number, name: string, canvas: Canvas): TagPlace => {
  const width = monoWidth(name, TAG_SIZE);
  return keptUpright(keptAcross(placeOn(side, offset), agent, width, canvas), agent, offset, canvas);
};
