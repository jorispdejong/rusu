interface SoftShadowProps {
  id: string;
  lift?: number;
  blur?: number;
}

export const SoftShadow = ({ id, lift = 14, blur = 16 }: SoftShadowProps) => (
  <filter id={id} x='-40%' y='-40%' width='180%' height='200%' colorInterpolationFilters='sRGB'>
    <feDropShadow
      dx='0'
      dy={lift}
      stdDeviation={blur}
      style={{ floodColor: 'var(--color-night)', floodOpacity: 'var(--figure-shadow)' }}
    />
  </filter>
);
