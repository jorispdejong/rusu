import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

export type Note = { at: Point; anchor: 'start' | 'middle' | 'end' };

interface ScopeNoteProps {
  note: Note;
  steps: number[];
  children: string;
}

export const ScopeNote = ({ note, steps, children }: ScopeNoteProps) => (
  <Part steps={steps}>
    <FigureText {...note.at} kind='note' anchor={note.anchor} delay={300}>
      {children}
    </FigureText>
  </Part>
);
