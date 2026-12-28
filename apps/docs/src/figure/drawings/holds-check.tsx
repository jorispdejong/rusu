interface HoldsCheckProps {
  x: number;
  y: number;
}

export const HoldsCheck = ({ x, y }: HoldsCheckProps) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r='9' className='fill-mint stroke-[color-mix(in_oklab,var(--color-mint)_70%,var(--color-cyan))]' />
    <path
      d='M -4 0.2 L -1.2 3 L 4.2 -2.8'
      fill='none'
      strokeWidth='1.8'
      strokeLinecap='round'
      strokeLinejoin='round'
      className='stroke-ink'
    />
  </g>
);
