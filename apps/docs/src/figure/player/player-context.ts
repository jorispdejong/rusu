'use client';

import { createContext } from 'react';

import type { Arrival, Standing } from '@/figure/agent/arrival-count';
import type { Canvas } from '@/figure/frame/canvas-edge';

import type { CurrentStep } from './step-sequence';

export type FigurePhase = 'waiting' | 'story' | 'chosen' | 'rest';

export type FigurePlay = {
  step: CurrentStep;
  target: CurrentStep;
  request: number;
  phase: FigurePhase;
  story: number;
  isRunning: boolean;
  isStill: boolean;
  choose: (step: CurrentStep) => void;
  replay: () => void;
};

const STILL_PLAY: FigurePlay = {
  step: null,
  target: null,
  request: 0,
  phase: 'rest',
  story: 0,
  isRunning: false,
  isStill: true,
  choose: () => {},
  replay: () => {},
};

export const PlayContext = createContext<FigurePlay>(STILL_PLAY);

export const ArrivalsContext = createContext<ReadonlyMap<string, number>>(new Map());

export const ArriveContext = createContext<(arrival: Arrival) => void>(() => {});

export const StandContext = createContext<(standing: Standing) => void>(() => {});

export type Settling = {
  join: (walker: string) => () => void;
  settle: (walker: string, request: number) => void;
};

export const SettlingContext = createContext<Settling>({ join: () => () => {}, settle: () => {} });

export const CanvasContext = createContext<Canvas | null>(null);

export const isBeforeStory = ({ phase, step }: Pick<FigurePlay, 'phase' | 'step'>): boolean =>
  step === null && phase !== 'rest';
