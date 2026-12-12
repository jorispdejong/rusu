'use client';

import { useEffect, useRef, useState } from 'react';

const CONFIRMATION_MILLISECONDS = 2000;

export type CopyStatus = 'idle' | 'copied' | 'failed';

export const useCopy = (text: string) => {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    [],
  );

  const showFor = (next: CopyStatus) => {
    setStatus(next);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setStatus('idle'), CONFIRMATION_MILLISECONDS);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      showFor('copied');
    } catch (error) {
      console.error(error);
      showFor('failed');
    }
  };

  return { status, copy };
};
