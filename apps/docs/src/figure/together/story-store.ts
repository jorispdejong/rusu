import { isInViewEnough } from '@/figure/player/view-share';

const FOCUS_SHARE = 0.4;

type Geometry = { top: number; height: number; figureTop: number; figureHeight: number };

type StorySnapshot = {
  focus: number | null;
  agent: number | null;
  played: readonly boolean[];
  geometry: readonly (Geometry | undefined)[];
};

type Story = {
  subscribe: (listener: () => void) => () => void;
  read: () => StorySnapshot;
  join: (index: number, element: HTMLElement) => () => void;
  lead: (index: number) => void;
  rest: (index: number) => void;
};

export const EMPTY_STORY: StorySnapshot = { focus: null, agent: null, played: [], geometry: [] };

const sameGeometry = (one: StorySnapshot['geometry'], other: StorySnapshot['geometry']): boolean =>
  one.length === other.length &&
  one.every((shape, index) => {
    const that = other[index];
    if (!shape || !that) return shape === that;
    return (
      shape.top === that.top &&
      shape.height === that.height &&
      shape.figureTop === that.figureTop &&
      shape.figureHeight === that.figureHeight
    );
  });

const createStory = (): Story => {
  const elements = new Map<number, HTMLElement>();
  const listeners = new Set<() => void>();
  let snapshot = EMPTY_STORY;
  let frame = 0;
  let detach = () => {};

  const publish = (next: Partial<StorySnapshot>) => {
    snapshot = { ...snapshot, ...next };
    for (const listener of listeners) listener();
  };

  const measure = () => {
    frame = 0;
    const screen = window.innerHeight;
    const marks = [...elements.entries()]
      .sort(([one], [other]) => one - other)
      .map(([index, element]) => {
        const box = element.getBoundingClientRect();
        const heading = element.closest('[data-figure]')?.previousElementSibling?.getBoundingClientRect();
        return { index, box, node: heading ? heading.top + heading.height / 2 : box.top };
      });

    const geometry: (Geometry | undefined)[] = [];
    let focus: number | null = null;
    let nearest = Number.POSITIVE_INFINITY;
    marks.forEach((mark, order) => {
      const end = marks[order + 1]?.node ?? mark.box.bottom;
      geometry[mark.index] = {
        top: Math.round(mark.node - mark.box.top),
        height: Math.round(end - mark.node),
        figureTop: Math.round(mark.box.top - mark.node),
        figureHeight: Math.round(mark.box.height),
      };
      const shownHeight = Math.min(mark.box.bottom, screen) - Math.max(mark.box.top, 0);
      if (!isInViewEnough({ shownHeight, height: mark.box.height, screenHeight: screen }, FOCUS_SHARE)) return;
      const distance = Math.abs((mark.box.top + mark.box.bottom) / 2 - screen / 2);
      if (distance < nearest) {
        nearest = distance;
        focus = mark.index;
      }
    });

    if (focus === snapshot.focus && sameGeometry(geometry, snapshot.geometry)) return;
    publish({ focus, geometry });
  };

  const schedule = () => {
    if (frame === 0) frame = window.requestAnimationFrame(measure);
  };

  const attach = () => {
    const resizes = new ResizeObserver(schedule);
    resizes.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    detach = () => {
      resizes.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.cancelAnimationFrame(frame);
      frame = 0;
    };
  };

  return {
    subscribe: listener => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    read: () => snapshot,
    join: (index, element) => {
      if (elements.size === 0) attach();
      elements.set(index, element);
      schedule();
      return () => {
        elements.delete(index);
        if (elements.size === 0) {
          detach();
          snapshot = EMPTY_STORY;
        }
      };
    },
    lead: index => {
      if (snapshot.agent !== index) publish({ agent: index });
    },
    rest: index => {
      if (snapshot.played[index]) return;
      const played = [...snapshot.played];
      played[index] = true;
      publish({ played });
    },
  };
};

const stories = new Map<string, Story>();

export const storyOf = (name: string): Story => {
  const known = stories.get(name);
  if (known) return known;
  const story = createStory();
  stories.set(name, story);
  return story;
};
