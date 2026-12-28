import type { ComponentType } from 'react';

import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureTurns } from '@/figure/together/figure-turns';

import { TURN_HEIGHT, TURN_WIDTH } from './turn-scene';
import { AwayDrawing } from './user-is-away';
import { AWAY_LABEL, AWAY_STEPS, AWAY_SUMMARY } from './user-is-away-story';
import { ThereDrawing } from './user-is-there';
import { THERE_LABEL, THERE_STEPS, THERE_SUMMARY } from './user-is-there-story';

type Case = { name: string; label: string; summary: string; steps: FigureStep[]; Drawing: ComponentType };

const CASES: Case[] = [
  {
    name: 'The user is there',
    label: THERE_LABEL,
    summary: THERE_SUMMARY,
    steps: THERE_STEPS,
    Drawing: ThereDrawing,
  },
  { name: 'The user is away', label: AWAY_LABEL, summary: AWAY_SUMMARY, steps: AWAY_STEPS, Drawing: AwayDrawing },
];

export const InTheChatOrParked = () => (
  <FigureTurns
    turns={CASES.map(({ name, label, summary, steps, Drawing }) => ({
      name,
      figure: (
        <Figure
          label={label}
          summary={summary}
          steps={steps}
          wide={{ width: TURN_WIDTH, height: TURN_HEIGHT, drawing: <Drawing /> }}
          tall={{ width: TURN_WIDTH, height: TURN_HEIGHT, drawing: <Drawing /> }}
          isNarrated={false}
        />
      ),
    }))}
  />
);
