const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export const watchReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

export const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches;
