import Image from 'next/image';
import Link from 'next/link';

import mark from '@rusu/brand/logo/mark-clear.svg';

const MARK_SIZE = 38;

interface LogoProps {
  href: string;
}

export const Logo = ({ href }: LogoProps) => (
  <Link href={href} aria-label='Rusu' className='group/logo flex items-center gap-2.5 rounded-lg'>
    <Image
      src={mark}
      alt=''
      width={MARK_SIZE}
      height={MARK_SIZE}
      priority
      className='transition-transform duration-700 ease-out group-hover/logo:rotate-90 motion-reduce:transition-none'
    />
    <span className='font-display text-[24px] leading-[30px] font-semibold tracking-[-0.03em]'>rusu</span>
  </Link>
);
