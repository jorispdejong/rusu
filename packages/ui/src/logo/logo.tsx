import Image from 'next/image';
import Link from 'next/link';

import mark from '@rusu/brand/logo/mark.svg';

const MARK_SIZE = 32;

interface LogoProps {
  href: string;
}

export const Logo = ({ href }: LogoProps) => (
  <Link href={href} aria-label='Rusu' className='flex items-center gap-2.5'>
    <Image src={mark} alt='' width={MARK_SIZE} height={MARK_SIZE} priority />
    <span className='font-display text-[22px] leading-none tracking-[-0.04em]'>rusu</span>
  </Link>
);
