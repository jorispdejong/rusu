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

import { NO_ARRIVALS, countArrivals } from '@/figure/agent/arrival-count';
import { TurnContext, type TurnStart } from '@/figure/together/figure-turns';

import {
  ArrivalsContext,
  ArriveContext,
  type FigurePhase,
  type FigurePlay,
  PlayContext,
  SettlingContext,
} from './player-context';
import { prefersReducedMotion, watchReducedMotion } from './reduced-motion';
import { type CurrentStep, type Schedule, playSteps } from './step-sequence';
import { useSettling } from './use-settling';
import {
  STORY_LEAD_MS,
  STORY_SHARE,
  VIEW_THRESHOLDS,
  headerHeight,
  isInViewEnough,
  isScrolledPast,
  viewOf,
} from './view-share';

const SHOWN_SHARE = 0.2;

const browserSchedule: Schedule = (callback, delayMs) => {
  const timer = window.setTimeout(callback, delayMs);
  return () => window.clearTimeout(timer);
};

interface FigurePlayerProps {
  stepCount: number;
  children: ReactNode;
}

export const FigurePlayer = ({ stepCount, children }: FigurePlayerProps) => {
  const root = useRef<HTMLDivElement>(null);
  const stopStory = useRef<() => void>(() => {});
  const storyStep = useRef(1);
  const stories = useRef(0);
  const isSeen = useRef(false);
  const isAwaitingView = useRef(false);
  const [target, setTarget] = useState<CurrentStep>(null);
  const [step, setStep] = useState<CurrentStep>(null);
  const [phase, setPhase] = useState<FigurePhase>('waiting');
  const [story, setStory] = useState(0);
  const [isInView, setIsInView] = useState<boolean | null>(null);
  const [isShown, setIsShown] = useState(false);
  const isStill = useSyncExternalStore(watchReducedMotion, prefersReducedMotion, () => false);
  const [arrivals, countArrival] = useReducer(countArrivals, NO_ARRIVALS);
  const turn = useContext(TurnContext);
  const isInTurns = turn !== null;
  const joinTurns = turn?.join;
  const goesOnWhenPassed = turn?.goesOnWhenPassed ?? false;
  const lastPhase = useRef<FigurePhase>('waiting');

  const { settling, request, settle } = useSettling(isStill);

  const beginStory = () => {
    stories.current += 1;
    setStory(stories.current);
    countArrival({ kind: 'begin', story: stories.current });
  };

  const tellStory = (first: number) => {
    isAwaitingView.current = false;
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

  const tellOnceSeen = () => {
    setPhase('story');
    beginStory();
    if (isSeen.current) {
      tellStory(1);
      return;
    }
    stopStory.current();
    storyStep.current = 1;
    setTarget(null);
    setStep(null);
    isAwaitingView.current = true;
  };

  const begin = useEffectEvent(() => {
    if (phase !== 'waiting') return;
    if (stepCount === 0) {
      setPhase('rest');
      return;
    }
    tellOnceSeen();
  });

  const tellAwaited = useEffectEvent(() => {
    if (isAwaitingView.current) tellStory(1);
  });

  const pauseOrResume = useEffectEvent((isVisible: boolean) => {
    if (phase !== 'story' || isAwaitingView.current) return;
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
        const view = viewOf(entry);
        isSeen.current = isInViewEnough(view, STORY_SHARE);
        if (isInViewEnough(view, SHOWN_SHARE)) setIsShown(true);
        if (isSeen.current) tellAwaited();
        if (!hasBegun && isSeen.current) {
          hasBegun = true;
          setIsShown(true);
          if (!isInTurns) startTimer = window.setTimeout(begin, STORY_LEAD_MS);
        }
      },
      { threshold: VIEW_THRESHOLDS },
    );
    observer.observe(target);

    return () => {
      observer.disconnect();
      window.clearTimeout(startTimer);
      stopStory.current();
    };
  }, [isStill, isInTurns]);

  useEffect(() => {
    if (isInView === null || isStill) return;
    pauseOrResume(isInView);
  }, [isInView, isStill]);

  const choose = (chosen: CurrentStep) => {
    isAwaitingView.current = false;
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

  const finishIfPassed = useEffectEvent(() => {
    if (!root.current) return;
    const { top, bottom } = root.current.getBoundingClientRect();
    if (!isScrolledPast(top, bottom, window.innerHeight, headerHeight(), !isAwaitingView.current)) return;
    setIsShown(true);
    choose(null);
  });

  useEffect(() => {
    if (!goesOnWhenPassed || isStill || phase !== 'story') return;
    const handleScroll = () => finishIfPassed();
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [goesOnWhenPassed, isStill, phase]);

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

  const startTurn = useEffectEvent((start: TurnStart) => {
    if (start === 'next' && !isStill) tellOnceSeen();
    else replay();
  });

  useEffect(() => joinTurns?.(start => startTurn(start)), [joinTurns]);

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
              data-reveal={isShown ? 'shown' : 'waiting'}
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
