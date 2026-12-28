import { ABSENT } from '@/figure/agent/route';
import type { FigureStep } from '@/figure/frame/step-rail';

export const LABEL =
  'Self-maintenance at work. The user tells agent a7f2 "Use bun, never npm.", which holds beyond the session, while a chat is gone when its session ends. The same happens when the work changes how work is done here, or when an instruction turns out to be false. a7f2 spawns subagent 3c9e, hands it a brief of what it saw, and goes on with its own task. The subagent follows SELF_MAINTENANCE.md, a manual of the engine. It reads PROJECT.md, which leads an agent to conventions/tooling.md, where the rule lives, and where a rule lives is its own call. It judges the change worth making, because the next agent would run npm. In doubt it makes the small change, and rewrites that rule in place, from "Install with npm install." to "Install with bun install.", so one rule remains. A fresh clone installs with bun too, so it also rewrites the same step in SET_UP_THIS_PROJECT.md, the runbook of the project. Two lines of _rusu changed. The plans in _rusu/ are kept by the agent that works a plan, not by self-maintenance.';

export const SUMMARY = 'the user says “Use bun, never npm.”, and a subagent rewrites the rule in _rusu/';

export const STEPS: FigureStep[] = [
  { text: 'the user said “Use bun, never npm.”, which holds beyond this session' },
  { agent: 'a7f2', text: 'told a subagent what it saw, and went on with its own task' },
  { agent: '3c9e', text: 'followed SELF_MAINTENANCE.md, the manual of the engine' },
  { agent: '3c9e', text: 'read PROJECT.md, which leads to tooling.md, where the rule lives' },
  { agent: '3c9e', text: 'judged the change worth making, because the next agent would run npm' },
  { agent: '3c9e', text: 'rewrote npm install to bun install in place, so one rule remains' },
  { agent: '3c9e', text: 'rewrote the runbook too, because a fresh clone installs with bun' },
];

export const SAID_AT = 1;

export const HAND_OFF_AT = 2;

export const MANUAL_AT = 3;

export const READ_AT = 4;

export const JUDGED_AT = 5;

export const REWRITE_AT = 6;

export const RUNBOOK_AT = 7;

export const REASONS = [
  { step: SAID_AT, text: 'a chat is gone when its session ends', at: 'said' },
  { step: READ_AT, text: 'where a rule lives is its own call', at: 'rule' },
  { step: JUDGED_AT, text: 'worth it: the next agent would run npm', at: 'rule' },
  { step: REWRITE_AT, text: 'in doubt, the small change', at: 'rule' },
  { step: RUNBOOK_AT, text: 'a fresh clone installs with bun too', at: 'rule' },
] as const;

export const OTHER_MOMENTS = ['the way of working changes', 'an instruction is false'];

export const PLANS_NOTE = 'kept as plans are worked';

export const AT_REST = STEPS.length + 1;

export const BRIEF_STOP = 0;

export const MANUAL_STOP = 1;

export const POINTER_STOP = 2;

export const RULE_STOP = 3;

export const RUNBOOK_STOP = 4;

export const WORKER_STOPS = [0, 0, 0, 0, 0, 0, 0];

export const HELPER_STOPS = [ABSENT, BRIEF_STOP, MANUAL_STOP, POINTER_STOP, POINTER_STOP, RULE_STOP, RUNBOOK_STOP];

export const HELPER_NAMES = ['3c9e', 'e41b', '9b05', '5d10'];

export const QUOTE = '“Use bun, never npm.”';

export const MANUAL = 'SELF_MAINTENANCE.md';

export const RUNBOOK = 'SET_UP_THIS_PROJECT.md';
