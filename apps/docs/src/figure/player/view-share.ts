export type View = { shownHeight: number; height: number; screenHeight: number };

export const STORY_SHARE = 0.4;

export const STORY_LEAD_MS = 1500;

export const VIEW_THRESHOLDS = Array.from({ length: 21 }, (_, index) => index / 20);

export const viewOf = (entry: IntersectionObserverEntry): View => ({
  shownHeight: entry.intersectionRect.height,
  height: entry.boundingClientRect.height,
  screenHeight: window.innerHeight,
});

export const isInViewEnough = ({ shownHeight, height, screenHeight }: View, share: number): boolean => {
  if (shownHeight <= 0 || height <= 0) return false;
  return shownHeight >= Math.min(height * share, screenHeight * share * 1.5);
};
