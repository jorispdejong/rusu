import { useId } from 'react';

export const AGENT_SIZES = {
  agent: { glow: 30, halo: 14, dot: 6.5, tag: 15 },
  subagent: { glow: 20, halo: 10, dot: 4.5, tag: 11 },
} as const;

export type AgentSize = keyof typeof AGENT_SIZES;

interface AgentBodyProps {
  size: AgentSize;
}

export const AgentBody = ({ size }: AgentBodyProps) => {
  const glowId = useId();
  const dotId = useId();
  const { glow, halo, dot } = AGENT_SIZES[size];

  return (
    <g>
      <defs>
        <radialGradient id={glowId}>
          <stop offset='0' stopColor='var(--color-coral)' stopOpacity='0.42' />
          <stop offset='0.55' stopColor='var(--color-coral)' stopOpacity='0.12' />
          <stop offset='1' stopColor='var(--color-coral)' stopOpacity='0' />
        </radialGradient>
        <radialGradient id={dotId} cx='0.35' cy='0.3' r='0.8'>
          <stop offset='0' stopColor='var(--color-white)' stopOpacity='0.75' />
          <stop offset='0.35' stopColor='var(--color-coral)' />
          <stop offset='1' stopColor='var(--color-coral)' />
        </radialGradient>
      </defs>
      <circle r={glow} fill={`url(#${glowId})`} />
      <circle
        r={halo}
        className='fill-surface/90 [filter:drop-shadow(0_3px_6px_color-mix(in_oklab,var(--color-night)_18%,transparent))]'
      />
      <circle r={dot} fill={`url(#${dotId})`} />
    </g>
  );
};
