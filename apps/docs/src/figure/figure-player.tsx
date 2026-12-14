'use client';

import {
  type ReactNode,
  useContext,
  useEffect,
  useEffectEvent,
  useReducer,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import { NO_ARRIVALS, countArrivals } from './arrival-count';
import { TurnContext } from './figure-turns';
import {
  ArrivalsContext,
  ArriveContext,
  type FigurePhase,
  type FigurePlay,
  PlayContext,
  type Settling,
  SettlingContext,
} from './player-context';
import { prefersReducedMotion, watchReducedMotion } from './reduced-motion';
import { type CurrentStep, SETTLE_MOST_MS, type Schedule, type Settle, playSteps } from './step-sequence';
import { isInViewEnough } from './view-share';

const SHOWN_SHARE = 0.2;
const STORY_SHARE = 0.4;
const STORY_LEAD_MS = 1500;
const THRESHOLDS = Array.from({ length: 21 }, (_, index) => index / 20);

const browserSchedule: Schedule = (callback, delayMs) => {
  const timer = window.setTimeout(callback, delayMs);
  return () => window.clearTimeout(timer);
};

type Waiting = { request: number; onSettled: () => void };

interface FigurePlayerProps {
  stepCount: number;
  children: ReactNode;
}

export const FigurePlayer = ({ stepCount, children }: FigurePlayerProps) => {
  const root = useRef<HTMLDivElement>(null);
  const stopStory = useRef<() => void>(() => {});
  const storyStep = useRef(1);
  const requests = useRef(0);
  const stories = useRef(0);
  const walkers = useRef(new Set<string>());
  const settled = useRef(new Map<string, number>());
  const waiting = useRef<Waiting | null>(null);
  const [target, setTarget] = useState<CurrentStep>(null);
  const [step, setStep] = useState<CurrentStep>(null);
  const [request, setRequest] = useState(0);
  const [phase, setPhase] = useState<FigurePhase>('waiting');
  const [story, setStory] = useState(0);
  const [isInView, setIsInView] = useState<boolean | null>(null);
  const [isShown, setIsShown] = useState(false);
  const isStill = useSyncExternalStore(watchReducedMotion, prefersReducedMotion, () => false);
  const [arrivals, countArrival] = useReducer(countArrivals, NO_ARRIVALS);
  const turn = useContext(TurnContext);
  const isInTurns = turn !== null;
  const joinTurns = turn?.join;
  const lastPhase = useRef<FigurePhase>('waiting');

  const finishWaiting = () => {
    const current = waiting.current;
    if (!current) return;
    const hasSettled = [...walkers.current].every(walker => (settled.current.get(walker) ?? 0) >= current.request);
    if (!hasSettled) return;
    waiting.current = null;
    current.onSettled();
  };

  const [settling] = useState<Settling>(() => ({
    join: walker => {
      walkers.current.add(walker);
      return () => {
        walkers.current.delete(walker);
        settled.current.delete(walker);
        finishWaiting();
      };
    },
    settle: (walker, settledRequest) => {
      if ((settled.current.get(walker) ?? 0) >= settledRequest) return;
      settled.current.set(walker, settledRequest);
      finishWaiting();
    },
  }));

  const settle: Settle = (_step, onSettled) => {
    requests.current += 1;
    const current = { request: requests.current, onSettled };
    setRequest(current.request);
    if (isStill) {
      onSettled();
      return () => {};
    }
    waiting.current = current;
    const latest = window.setTimeout(() => {
      if (waiting.current !== current) return;
      waiting.current = null;
      onSettled();
    }, SETTLE_MOST_MS);
    const first = window.setTimeout(finishWaiting, 0);
    return () => {
      window.clearTimeout(latest);
      window.clearTimeout(first);
      if (waiting.current === current) waiting.current = null;
    };
  };

  const beginStory = () => {
    stories.current += 1;
    setStory(stories.current);
    countArrival({ kind: 'begin', story: stories.current });
  };

  const tellStory = (first: number) => {
    stopStory.current();
    stopStory.current = playSteps(
      stepCount,
      browserSchedule,
      settle,
      asked => {
        if (asked === null) {
          setPhase('rest');
          setTarget(null);
          return;
        }
        storyStep.current = asked;
        setTarget(asked);
      },
      setStep,
      first,
    );
  };

  const begin = useEffectEvent(() => {
    if (stepCount === 0) {
      setPhase('rest');
      return;
    }
    setPhase('story');
    beginStory();
    tellStory(1);
  });

  const pauseOrResume = useEffectEvent((isVisible: boolean) => {
    if (phase !== 'story') return;
    if (isVisible) tellStory(storyStep.current);
    else stopStory.current();
  });

  useEffect(() => {
    const target = root.current;
    if (!target) return;
    if (isStill) return;

    let startTimer = 0;
    let hasBegun = false;
    const observer = new IntersectionObserver(
      entries => {
        const entry = entries.at(-1);
        if (!entry) return;
        setIsInView(entry.isIntersecting);
        const view = {
          shownHeight: entry.intersectionRect.height,
          height: entry.boundingClientRect.height,
          screenHeight: window.innerHeight,
        };
        if (isInViewEnough(view, SHOWN_SHARE)) setIsShown(true);
        if (!hasBegun && isInViewEnough(view, STORY_SHARE)) {
          hasBegun = true;
          setIsShown(true);
          if (!isInTurns) startTimer = window.setTimeout(begin, STORY_LEAD_MS);
        }
      },
      { threshold: THRESHOLDS },
    );
    observer.observe(target);

    return () => {
      observer.disconnect();
      window.clearTimeout(startTimer);
      stopStory.current();
    };
  }, [isStill, isInTurns]);

  useEffect(() => {
    if (isInView === null) return;
    pauseOrResume(isInView);
  }, [isInView]);

  const choose = (chosen: CurrentStep) => {
    stopStory.current();
    if (chosen === null) {
      setPhase('rest');
      setTarget(null);
      setStep(null);
      return;
    }
    if (phase === 'rest' || phase === 'waiting') beginStory();
    setPhase('chosen');
    setTarget(chosen);
    stopStory.current = settle(chosen, () => setStep(chosen));
  };

  const replay = () => {
    if (isStill) {
      choose(1);
      return;
    }
    setIsShown(true);
    setPhase('story');
    beginStory();
    tellStory(1);
  };

  const startTurn = useEffectEvent(() => replay());

  useEffect(() => joinTurns?.(() => startTurn()), [joinTurns]);

  const finishTurn = useEffectEvent(() => turn?.onRest());

  useEffect(() => {
    if (lastPhase.current === 'story' && phase === 'rest') finishTurn();
    lastPhase.current = phase;
  }, [phase]);

  const shownPhase = isStill && phase !== 'chosen' ? 'rest' : phase;
  const isPaused = !isStill && isInView === false;
  const play: FigurePlay = {
    step: isStill && phase !== 'chosen' ? null : step,
    target: isStill && phase !== 'chosen' ? null : target,
    request,
    phase: shownPhase,
    story,
    isRunning: isInView === true && !isStill,
    isStill,
    choose,
    replay,
  };

  const reportPlay = useEffectEvent(() => turn?.onPlay?.(play));

  useEffect(() => {
    reportPlay();
  }, [step, target, phase, request, story, isStill]);

  return (
    <PlayContext value={play}>
      <SettlingContext value={settling}>
        <ArriveContext value={arrival => countArrival({ kind: 'arrive', arrival })}>
          <ArrivalsContext value={arrivals.counts}>
            <div
              ref={root}
              data-reveal=''
              data-shown={isShown ? '' : undefined}
              data-step={step ?? undefined}
              data-phase={shownPhase}
              data-paused={isPaused ? '' : undefined}
              className='relative'
            >
              {children}
            </div>
          </ArrivalsContext>
        </ArriveContext>
      </SettlingContext>
    </PlayContext>
  );
};
