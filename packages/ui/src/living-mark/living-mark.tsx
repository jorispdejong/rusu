'use client';

import { createLivingMarkScene } from '#living-mark/living-mark-scene.ts';
import { SceneCanvas } from '#scene/scene-canvas.tsx';

interface LivingMarkProps {
  onNote?: (text: string) => void;
  className?: string;
}

export const LivingMark = ({ onNote, className }: LivingMarkProps) => (
  <SceneCanvas createScene={createLivingMarkScene} onNote={onNote} className={className} />
);
