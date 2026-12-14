'use client';

import { useSyncExternalStore } from 'react';

const watchNothing = () => () => {};

export const useIsHydrated = (): boolean =>
  useSyncExternalStore(
    watchNothing,
    () => true,
    () => false,
  );
