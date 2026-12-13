export type View = { shownHeight: number; height: number; screenHeight: number };

export const isInViewEnough = ({ shownHeight, height, screenHeight }: View, share: number): boolean => {
  if (shownHeight <= 0 || height <= 0) return false;
  return shownHeight >= Math.min(height * share, screenHeight * share * 1.5);
};
