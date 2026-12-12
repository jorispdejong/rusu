'use client';

import { useEffect, useState } from 'react';

const TOP_OFFSET = 140;
const ID_SEPARATOR = '|';

export const useActiveHeading = (ids: string[]) => {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null);
  const joinedIds = ids.join(ID_SEPARATOR);

  useEffect(() => {
    const watchedIds = joinedIds ? joinedIds.split(ID_SEPARATOR) : [];

    const handleScroll = () => {
      let current: string | null = watchedIds[0] ?? null;
      for (const id of watchedIds) {
        const heading = document.getElementById(id);
        if (heading && heading.getBoundingClientRect().top <= TOP_OFFSET) current = id;
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [joinedIds]);

  return { activeId };
};
