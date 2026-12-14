import type { ReactNode } from 'react';

import { cn } from '@rusu/ui/class-names';

import { HoldsCheck } from '@/figure/folder-row';
import { OUTSIDE_DASH, OWNER_COLOUR, type Owner } from '@/figure/owner';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

export const RULE_HEIGHT = 39;
export const RULE_GAP = 8;
export const RULE_TEXT_INSET = 26;
export const RULE_BASELINE = 21;
export const REASON_DROP = 21;

const DOT_INSET = 13;
const DOT_DROP = 16;
const CHECK_INSET = 17;

export const ruleBox = (sheet: Box, top: number, rows = 1): Box => ({
  x: sheet.x + 16,
  y: sheet.y + top,
  width: sheet.width - 32,
  height: RULE_HEIGHT + (rows - 1) * REASON_DROP,
});

export const ruleText = (box: Box) => ({ x: box.x + RULE_TEXT_INSET, y: box.y + RULE_BASELINE });

interface RuleRowProps {
  box: Box;
  owner: Owner;
  text?: string;
  isDraft?: boolean;
  isHeld?: boolean;
  children?: ReactNode;
}

export const RuleRow = ({ box, owner, text, isDraft = false, isHeld = false, children }: RuleRowProps) => {
  const at = ruleText(box);

  return (
    <g>
      <rect
        {...box}
        rx='11'
        strokeWidth={isDraft ? 1.5 : 0}
        strokeDasharray={isDraft ? OUTSIDE_DASH : undefined}
        className={cn(isDraft ? 'fill-surface stroke-coral' : 'fill-ink/[0.035] dark:fill-ink/[0.06]')}
      />
      <circle
        cx={box.x + DOT_INSET}
        cy={box.y + DOT_DROP}
        r='3'
        fill={isDraft ? OWNER_COLOUR.agent : OWNER_COLOUR[owner]}
      />
      {text && (
        <text
          x={at.x}
          y={at.y}
          className={cn('font-text text-[14px] font-medium', isDraft ? 'fill-coral' : 'fill-ink/85')}
        >
          {text}
        </text>
      )}
      {children}
      {isHeld && <HoldsCheck x={box.x + box.width - CHECK_INSET} y={box.y + DOT_DROP} />}
    </g>
  );
};
