'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

interface NavLinkProps {
  href: string;
  children: ReactNode;
}

export const NavLink = ({ href, children }: NavLinkProps) => {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      aria-current={pathname === href ? 'page' : undefined}
      className='rounded-sm transition-colors hover:text-blue'
    >
      {children}
    </Link>
  );
};
