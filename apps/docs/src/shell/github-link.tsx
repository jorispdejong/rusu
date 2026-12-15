import { cn } from '@rusu/ui/class-names';
import { GITHUB_URL } from '@rusu/utils/site-links';

const GITHUB_MARK =
  'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.18-.02-2.13-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a10.9 10.9 0 0 1 5.75 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.23 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z';

interface GitHubLinkProps {
  className?: string;
}

export const GitHubLink = ({ className }: GitHubLinkProps) => (
  <a
    href={GITHUB_URL}
    target='_blank'
    rel='noreferrer'
    className={cn('-m-2.5 inline-flex rounded-full p-2.5 transition-colors duration-200 hover:text-blue', className)}
  >
    <svg aria-hidden='true' viewBox='0 0 24 24' fill='currentColor' className='size-5'>
      <path d={GITHUB_MARK} />
    </svg>
    <span className='sr-only'>GitHub (opens in a new tab)</span>
  </a>
);
