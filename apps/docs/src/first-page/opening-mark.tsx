'use client';

import { SceneCanvas } from '@rusu/ui/scene/scene-canvas';

import { createOpeningScene } from './opening-scene';

interface OpeningMarkProps {
  className?: string;
}

export const OpeningMark = ({ className }: OpeningMarkProps) => (
  <SceneCanvas createScene={createOpeningScene} className={className} />
);
