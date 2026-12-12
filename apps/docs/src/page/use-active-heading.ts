'use client';

import { useEffect, useState } from 'react';

import { type HeadingPosition, pickActiveHeading } from './active-heading';

const TOP_OFFSET = 140;
const PAGE_END_SLACK = 2;
const ID_SEPARATOR = '|';

export const useActiveHeading = (ids: string[]) => {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null);
  const joinedIds = ids.join(ID_SEPARATOR);

  useEffect(() => {
    const watchedIds = joinedIds ? joinedIds.split(ID_SEPARATOR) : [];

    const handleScroll = () => {
      const positions = watchedIds.flatMap((id): HeadingPosition[] => {
        const heading = document.getElementById(id);
        return heading ? [{ id, top: heading.getBoundingClientRect().top }] : [];
      });
      const page = document.documentElement;
      const isScrollable = page.scrollHeight > window.innerHeight + PAGE_END_SLACK;
      const isAtPageEnd = isScrollable && window.innerHeight + window.scrollY >= page.scrollHeight - PAGE_END_SLACK;
      setActiveId(pickActiveHeading(positions, TOP_OFFSET, isAtPageEnd));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [joinedIds]);

  return { activeId };
};
