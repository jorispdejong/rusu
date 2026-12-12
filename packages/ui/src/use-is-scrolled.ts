'use client';

import { useEffect, useState } from 'react';

const SCROLLED_FROM_PIXELS = 24;

export const useIsScrolled = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY >= SCROLLED_FROM_PIXELS);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { isScrolled };
};
