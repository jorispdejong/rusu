import { type Ref, useImperativeHandle, useRef } from 'react';

import type { ActorPaths } from './actor-walk';
import { type Route, exitPath, legPaths, orbitPath } from './route';

interface WayPathsProps {
  way: Route;
  ref: Ref<ActorPaths>;
}

export const WayPaths = ({ way, ref }: WayPathsProps) => {
  const legRefs = useRef<Array<SVGPathElement | null>>([]);
  const orbitRefs = useRef<Array<SVGPathElement | null>>([]);
  const exitRef = useRef<SVGPathElement>(null);
  const exit = exitPath(way);

  useImperativeHandle(ref, () => ({
    legs: legRefs.current,
    orbits: orbitRefs.current,
    get exit() {
      return exitRef.current;
    },
  }));

  return (
    <>
      {legPaths(way).map((leg, index) => (
        <path
          key={index}
          ref={element => {
            legRefs.current[index] = element;
          }}
          d={leg}
        />
      ))}
      {way.legs.map((leg, index) =>
        leg.orbit ? (
          <path
            key={`orbit-${index}`}
            ref={element => {
              orbitRefs.current[index] = element;
            }}
            d={orbitPath(leg.to, leg.orbit)}
          />
        ) : null,
      )}
      {exit && <path ref={exitRef} d={exit} />}
    </>
  );
};
