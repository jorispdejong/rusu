'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

const VISIBLE_SHARE = 0.2;

interface RevealProps {
  className?: string;
  children: ReactNode;
}

export const Reveal = ({ className, children }: RevealProps) => {
  const element = useRef<HTMLDivElement>(null);
  const [isShown, setIsShown] = useState(false);

  useEffect(() => {
    const target = element.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        setIsShown(true);
        observer.disconnect();
      },
      { threshold: VISIBLE_SHARE },
    );
    observer.observe(target);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={element} data-reveal='' data-shown={isShown ? '' : undefined} className={className}>
      {children}
    </div>
  );
};
