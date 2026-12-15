import { cn } from '@rusu/ui/class-names';

import { EntryCard } from './entry-card';
import type { InDepthEntry } from './lift-entries';

const THREE_TO_A_ROW = 3;

const ITEM = 'min-w-[min(100%,320px)] grow';

interface InDepthProps {
  entries: InDepthEntry[];
}

export const InDepth = ({ entries }: InDepthProps) => {
  const isAlone = entries.length === 1;
  const isInThrees = entries.length % THREE_TO_A_ROW === 0;
  const basis = isInThrees ? 'basis-[calc((100%-2.5rem)/3)]' : 'basis-[calc((100%-1.25rem)/2)]';

  return (
    <ul className='flex flex-wrap gap-5'>
      {entries.map(entry => (
        <li key={entry.route} className={cn(ITEM, basis)}>
          <EntryCard entry={entry} isAlone={isAlone} />
        </li>
      ))}
    </ul>
  );
};
