import { CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';

const STAND_GAP = 18;

export const besideChip = (at: Point, command: string): Point => {
  const chip = commandChipBox(at, command);
  return { x: chip.x + chip.width + STAND_GAP, y: chip.y + chip.height / 2 };
};

interface CommandProps {
  at: Point;
  command: string;
  step: number;
  until?: number;
}

export const Command = ({ at, command, step, until }: CommandProps) => {
  const chip = commandChipBox(at, command);

  return (
    <Part steps={[step]} until={until}>
      <Added step={step} box={chip} corner={chip.height / 2}>
        <CommandChip {...at} command={command} delay={150} />
      </Added>
    </Part>
  );
};
