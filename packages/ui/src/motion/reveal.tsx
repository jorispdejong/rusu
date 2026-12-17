'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

const LINE_OF_SIGHT = '0px 0px -15% 0px';

interface RevealProps {
  className?: string;
  children: ReactNode;
}

export const Reveal = ({ className, children }: RevealProps) => {
  const element = useRef<HTMLDivElement>(null);
  const [isWaiting, setIsWaiting] = useState(false);
  const [isAway, setIsAway] = useState(false);

  useEffect(() => {
    const target = element.current;
    if (!target) return;

    const arrival = new IntersectionObserver(
      entries => {
        const isBelow = entries.every(entry => !entry.isIntersecting && entry.boundingClientRect.top > 0);
        setIsWaiting(isBelow);
        if (!isBelow) arrival.disconnect();
      },
      { rootMargin: LINE_OF_SIGHT },
    );
    const presence = new IntersectionObserver(entries => setIsAway(!entries.at(-1)?.isIntersecting));
    arrival.observe(target);
    presence.observe(target);

    return () => {
      arrival.disconnect();
      presence.disconnect();
    };
  }, []);

  return (
    <div
      ref={element}
      data-reveal={isWaiting ? 'waiting' : 'shown'}
      data-away={isAway ? '' : undefined}
      className={className}
    >
      {children}
    </div>
  );
};
