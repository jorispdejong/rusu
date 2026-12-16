const AGENTS = [
  { id: 'reading-agent-one', from: 60, to: 196, delaySeconds: 0 },
  { id: 'reading-agent-two', from: 260, to: 372, delaySeconds: 3 },
  { id: 'reading-agent-three', from: 430, to: 548, delaySeconds: 6 },
];

export const ReadingAgents = () => (
  <svg
    aria-hidden='true'
    viewBox='0 0 60 680'
    className='pointer-events-none absolute top-0 left-[110px] hidden h-[680px] w-[60px] lg:block'
  >
    <defs>
      {AGENTS.map(agent => (
        <linearGradient
          key={agent.id}
          id={agent.id}
          gradientUnits='userSpaceOnUse'
          x1='30'
          y1={agent.from}
          x2='30'
          y2={agent.to}
        >
          <stop offset='0' stopColor='var(--color-coral)' stopOpacity='0' />
          <stop offset='1' stopColor='var(--color-coral)' />
        </linearGradient>
      ))}
    </defs>
    {AGENTS.map(agent => (
      <g key={agent.id}>
        <path
          d={`M 30 ${agent.from} V ${agent.to}`}
          fill='none'
          stroke={`url(#${agent.id})`}
          strokeWidth='2'
          strokeLinecap='round'
        />
        <g
          className='animate-agent [offset-distance:100%] [offset-rotate:0deg]'
          style={{
            offsetPath: `path('M 30 ${agent.from} L 30 ${agent.to}')`,
            animationDelay: `${agent.delaySeconds}s`,
          }}
        >
          <circle r='18' fill='var(--color-surface)' />
          <circle r='7' fill='var(--color-coral)' />
        </g>
      </g>
    ))}
  </svg>
);
