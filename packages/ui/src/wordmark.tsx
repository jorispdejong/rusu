import { WORDMARK } from '@rusu/brand/wordmark';

interface WordmarkProps {
  className?: string;
}

export const Wordmark = ({ className }: WordmarkProps) => (
  <svg viewBox={`0 0 ${WORDMARK.width} ${WORDMARK.height}`} fill='none' aria-hidden='true' className={className}>
    <path d={WORDMARK.path} stroke='currentColor' strokeWidth={WORDMARK.weight} />
  </svg>
);
