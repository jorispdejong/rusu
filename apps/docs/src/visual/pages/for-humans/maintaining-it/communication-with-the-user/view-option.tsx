import { Mark } from '@/figure/acts/flip';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { StepGate } from '@/figure/player/step-gate';

const RING_LEFT = 18;
const RING_LIFT = 5;

interface ViewOptionProps {
  at: Point;
  text: string;
  chosenFrom?: number;
}

export const ViewOption = ({ at, text, chosenFrom }: ViewOptionProps) => {
  const ring = { x: at.x - RING_LEFT, y: at.y - RING_LIFT };
  const open = <Mark {...ring} kind='open' />;

  return (
    <>
      {chosenFrom === undefined ? (
        open
      ) : (
        <StepGate from={chosenFrom} otherwise={open}>
          <Mark {...ring} kind='holds' />
        </StepGate>
      )}
      <FigureText {...at}>{text}</FigureText>
    </>
  );
};
