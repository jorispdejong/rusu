'use client';

import type { Scene } from '#scene/scene.ts';
import { useScene } from '#scene/use-scene.ts';

interface SceneCanvasProps {
  createScene: () => Scene;
  onNote?: (text: string) => void;
  className?: string;
}

export const SceneCanvas = ({ createScene, onNote, className }: SceneCanvasProps) => {
  const { canvas } = useScene(createScene, onNote);

  return <canvas ref={canvas} aria-hidden='true' className={className} />;
};
