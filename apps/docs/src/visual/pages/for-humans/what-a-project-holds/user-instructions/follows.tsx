import { Mark } from '@/figure/acts/flip';
import { OnArrival } from '@/figure/agent/arrivals';
import { PopCheck } from '@/figure/drawings/effects';
import { type Row, blockBox, markOf } from '@/visual/pages/for-humans/parts';

const FOLLOWS_AFTER_READ = 1800;

interface FollowsProps {
  actor: string;
  stop: number;
  row: Row;
}

export const Follows = ({ actor, stop, row }: FollowsProps) => {
  const spot = markOf(blockBox(row));

  return (
    <OnArrival actor={actor} stop={stop} still={<Mark {...spot} kind='holds' />}>
      <PopCheck {...spot} delay={FOLLOWS_AFTER_READ} />
    </OnArrival>
  );
};
