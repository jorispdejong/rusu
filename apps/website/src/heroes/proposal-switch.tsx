import { PROPOSALS, PROPOSALS_ROUTE, routeOf } from '@/heroes/proposals';
import { NavLink } from '@/shell/nav-link';

const CHOICE =
  'rounded-full px-3.5 py-1.5 whitespace-nowrap transition-colors duration-200 hover:text-blue aria-[current=page]:bg-ink aria-[current=page]:text-ground';

export const ProposalSwitch = () => (
  <nav
    aria-label='Hero proposals'
    className='fixed bottom-4 left-1/2 z-30 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full bg-surface/90 p-1.5 text-[13px] leading-5 font-semibold shadow-[0_10px_30px] ring-1 shadow-night/15 ring-ink/10 backdrop-blur-xl [scrollbar-width:none]'
  >
    <NavLink href={PROPOSALS_ROUTE} className={CHOICE}>
      All
    </NavLink>
    <NavLink href='/' className={CHOICE}>
      Current
    </NavLink>
    {PROPOSALS.map((proposal, order) => (
      <NavLink key={proposal.slug} href={routeOf(proposal)} className={CHOICE}>
        {order + 1}. {proposal.label ?? proposal.name}
      </NavLink>
    ))}
  </nav>
);
