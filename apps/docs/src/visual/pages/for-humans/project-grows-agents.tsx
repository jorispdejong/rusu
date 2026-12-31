import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';

import { type Layout, routeTo, visitorRoute } from './project-grows-scene';
import { READ_STOP, WORKERS, WORK_STOP, stopsOf } from './project-grows-story';
import { GROUP_CORNER } from './work-group';

const READ_CORNER = 14;
const VISITOR = 'visitor';
const VISITOR_NAMES = ['c2d7', '51fa', '0e8c', 'd36a', '7a31', 'b4e9'];

interface AgentsProps {
  layout: Layout;
}

export const Agents = ({ layout }: AgentsProps) => (
  <>
    {WORKERS.map(worker => (
      <g key={worker.id}>
        <OnArrival actor={worker.id} stop={READ_STOP}>
          <ReadSweep {...layout.read} corner={READ_CORNER} />
        </OnArrival>
        <Actor
          id={worker.id}
          route={routeTo(layout, layout.spots[worker.spot])}
          stepStops={worker.stops}
          rest='stay'
          restStop={ABSENT}
          names={[worker.name]}
        />
      </g>
    ))}
    <OnArrival actor={VISITOR} stop={READ_STOP}>
      <ReadSweep {...layout.read} corner={READ_CORNER} />
    </OnArrival>
    <OnArrival actor={VISITOR} stop={WORK_STOP}>
      <Flash {...layout.work.payments} corner={GROUP_CORNER} />
    </OnArrival>
    <Actor id={VISITOR} route={visitorRoute(layout)} stepStops={stopsOf({})} names={VISITOR_NAMES} />
  </>
);
