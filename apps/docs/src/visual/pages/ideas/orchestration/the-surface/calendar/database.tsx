import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';

const DISC = 16;

export const Database = ({ box: { x, y, width, height }, name, note }: { box: Box; name: string; note: string }) => {
  const middle = width / 2;
  const right = x + width;
  const bottom = y + height;

  return (
    <g>
      <path
        d={`M ${x} ${y} V ${bottom} A ${middle} ${DISC} 0 0 0 ${right} ${bottom} V ${y} Z`}
        className={`fill-blue/12 ${FADE}`}
        style={at(200)}
      />
      <ellipse
        cx={x + middle}
        cy={y}
        rx={middle}
        ry={DISC}
        className={`fill-blue/20 stroke-blue/25 ${FADE}`}
        style={at(200)}
      />
      <FigureText x={x + middle} y={y + height / 2 + 8} kind='title' anchor='middle' delay={300}>
        {name}
      </FigureText>
      <FigureText x={x + middle} y={y + height / 2 + 32} kind='note' anchor='middle' delay={300}>
        {note}
      </FigureText>
    </g>
  );
};
