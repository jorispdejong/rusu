'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

interface NavLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export const NavLink = ({ href, className, children }: NavLinkProps) => {
  const pathname = usePathname();

  return (
    <Link href={href} aria-current={pathname === href ? 'page' : undefined} className={className}>
      {children}
    </Link>
  );
};
