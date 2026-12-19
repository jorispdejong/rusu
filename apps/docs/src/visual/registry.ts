import type { ComponentType } from 'react';

import type { FigureBinding } from './bind-figures';
import { SESSION_PAGE_FIGURES } from './pages/for-humans/a-session/figures';
import { EXISTING_PROJECT_PAGE_FIGURES } from './pages/for-humans/add-to-project/existing-project/figures';
import { ADD_TO_PROJECT_PAGE_FIGURES } from './pages/for-humans/add-to-project/figures';
import { NEW_PROJECT_PAGE_FIGURES } from './pages/for-humans/add-to-project/new-project/figures';
import { UPGRADE_PAGE_FIGURES } from './pages/for-humans/add-to-project/upgrade/figures';
import { FOR_HUMANS_FIGURES } from './pages/for-humans/figures';
import { INSTALLATION_PAGE_FIGURES } from './pages/for-humans/installation/figures';
import { LIBRARY_PAGE_FIGURES } from './pages/for-humans/library/figures';
import { COMMUNICATION_WITH_THE_USER_PAGE_FIGURES } from './pages/for-humans/maintaining-it/communication-with-the-user/figures';
import { KEEPING_THE_INSTRUCTIONS_TRUE_PAGE_FIGURES } from './pages/for-humans/maintaining-it/keeping-the-instructions-true/figures';
import { HOW_TO_WRITE_INSTRUCTIONS_PAGE_FIGURES } from './pages/for-humans/maintaining-it/keeping-the-instructions-true/how-to-write-instructions/figures';
import { DRIFT_PAGE_FIGURES } from './pages/for-humans/maintaining-it/keeping-the-plans-true/drift/figures';
import { MEMORY_PAGE_FIGURES } from './pages/for-humans/maintaining-it/keeping-the-plans-true/memory/figures';
import { WHAT_IS_TRUE_NOW_PAGE_FIGURES } from './pages/for-humans/maintaining-it/keeping-the-plans-true/what-is-true-now/figures';
import { QUESTIONS_PAGE_FIGURES } from './pages/for-humans/maintaining-it/questions/figures';
import { GIT_PAGE_FIGURES } from './pages/for-humans/maintaining-it/sharing-the-project/figures';
import { HOW_TO_WORK_PAGE_FIGURES } from './pages/for-humans/using-it/how-to-work/figures';
import { WHERE_TO_START_PAGE_FIGURES } from './pages/for-humans/using-it/where-to-start/figures';
import { WHERE_TO_WORK_PAGE_FIGURES } from './pages/for-humans/using-it/where-to-work/figures';
import { COMMANDS_PAGE_FIGURES } from './pages/for-humans/what-a-project-holds/engine/commands/figures';
import { ENGINE_PAGE_FIGURES } from './pages/for-humans/what-a-project-holds/engine/figures';
import { HOOKS_PAGE_FIGURES } from './pages/for-humans/what-a-project-holds/engine/hooks/figures';
import { MANUALS_PAGE_FIGURES } from './pages/for-humans/what-a-project-holds/engine/manuals/figures';
import { A_PLAN_PAGE_FIGURES } from './pages/for-humans/what-a-project-holds/plan-folders/a-plan/figures';
import { PLAN_FOLDERS_FIGURES } from './pages/for-humans/what-a-project-holds/plan-folders/figures';
import { CONVENTIONS_PAGE_FIGURES } from './pages/for-humans/what-a-project-holds/project-instructions/conventions/figures';
import { PROJECT_INSTRUCTIONS_PAGE_FIGURES } from './pages/for-humans/what-a-project-holds/project-instructions/figures';
import { USER_INSTRUCTIONS_PAGE_FIGURES } from './pages/for-humans/what-a-project-holds/user-instructions/figures';
import { ORCHESTRATION_FIGURES } from './pages/ideas/orchestration/figures';
import { ACTIONS_FIGURES } from './pages/ideas/orchestration/the-surface/actions/figures';
import { BRIEFING_FIGURES } from './pages/ideas/orchestration/the-surface/briefing/figures';
import { CALENDAR_AGENTS_FIGURES } from './pages/ideas/orchestration/the-surface/calendar/agents/figures';
import { DATA_MODEL_FIGURES } from './pages/ideas/orchestration/the-surface/calendar/data-model/figures';
import { EXAMPLES_FIGURES } from './pages/ideas/orchestration/the-surface/calendar/examples/figures';
import { CALENDAR_FIGURES } from './pages/ideas/orchestration/the-surface/calendar/figures';
import { THE_SURFACE_FIGURES } from './pages/ideas/orchestration/the-surface/figures';
import { LEDGER_FIGURES } from './pages/ideas/orchestration/the-surface/ledger/figures';
import { SURFACE_QUESTIONS_FIGURES } from './pages/ideas/orchestration/the-surface/questions/figures';
import { QUEUE_FIGURES } from './pages/ideas/orchestration/the-surface/queue/figures';

export type PageFigures = FigureBinding<ComponentType>[];

const HOLDS = '/for-humans/what-a-project-holds';
const USING = '/for-humans/using-it';
const MAINTAINING = '/for-humans/maintaining-it';
const ADD_TO_PROJECT = '/for-humans/add-to-project';
const THE_SURFACE = '/ideas/orchestration/the-surface';

const FIGURES_BY_ROUTE: Record<string, PageFigures> = {
  '/for-humans': FOR_HUMANS_FIGURES,
  [`${HOLDS}/engine`]: ENGINE_PAGE_FIGURES,
  [`${HOLDS}/engine/manuals`]: MANUALS_PAGE_FIGURES,
  [`${HOLDS}/engine/hooks`]: HOOKS_PAGE_FIGURES,
  [`${HOLDS}/engine/commands`]: COMMANDS_PAGE_FIGURES,
  [`${HOLDS}/plan-folders`]: PLAN_FOLDERS_FIGURES,
  [`${HOLDS}/plan-folders/a-plan`]: A_PLAN_PAGE_FIGURES,
  [`${HOLDS}/project-instructions`]: PROJECT_INSTRUCTIONS_PAGE_FIGURES,
  [`${HOLDS}/project-instructions/conventions`]: CONVENTIONS_PAGE_FIGURES,
  [`${HOLDS}/user-instructions`]: USER_INSTRUCTIONS_PAGE_FIGURES,
  [`${USING}/where-to-start`]: WHERE_TO_START_PAGE_FIGURES,
  [`${USING}/where-to-work`]: WHERE_TO_WORK_PAGE_FIGURES,
  [`${USING}/how-to-work`]: HOW_TO_WORK_PAGE_FIGURES,
  [`${MAINTAINING}/keeping-the-plans-true/what-is-true-now`]: WHAT_IS_TRUE_NOW_PAGE_FIGURES,
  [`${MAINTAINING}/keeping-the-plans-true/memory`]: MEMORY_PAGE_FIGURES,
  [`${MAINTAINING}/keeping-the-plans-true/drift`]: DRIFT_PAGE_FIGURES,
  [`${MAINTAINING}/keeping-the-instructions-true`]: KEEPING_THE_INSTRUCTIONS_TRUE_PAGE_FIGURES,
  [`${MAINTAINING}/keeping-the-instructions-true/how-to-write-instructions`]: HOW_TO_WRITE_INSTRUCTIONS_PAGE_FIGURES,
  [`${MAINTAINING}/questions`]: QUESTIONS_PAGE_FIGURES,
  [`${MAINTAINING}/communication-with-the-user`]: COMMUNICATION_WITH_THE_USER_PAGE_FIGURES,
  [`${MAINTAINING}/sharing-the-project`]: GIT_PAGE_FIGURES,
  '/for-humans/a-session': SESSION_PAGE_FIGURES,
  '/for-humans/library': LIBRARY_PAGE_FIGURES,
  '/for-humans/installation': INSTALLATION_PAGE_FIGURES,
  [ADD_TO_PROJECT]: ADD_TO_PROJECT_PAGE_FIGURES,
  [`${ADD_TO_PROJECT}/new-project`]: NEW_PROJECT_PAGE_FIGURES,
  [`${ADD_TO_PROJECT}/existing-project`]: EXISTING_PROJECT_PAGE_FIGURES,
  [`${ADD_TO_PROJECT}/upgrade`]: UPGRADE_PAGE_FIGURES,
  '/ideas/orchestration': ORCHESTRATION_FIGURES,
  [THE_SURFACE]: THE_SURFACE_FIGURES,
  [`${THE_SURFACE}/calendar`]: CALENDAR_FIGURES,
  [`${THE_SURFACE}/calendar/examples`]: EXAMPLES_FIGURES,
  [`${THE_SURFACE}/calendar/the-data-model`]: DATA_MODEL_FIGURES,
  [`${THE_SURFACE}/calendar/how-agents-use-it`]: CALENDAR_AGENTS_FIGURES,
  [`${THE_SURFACE}/briefing`]: BRIEFING_FIGURES,
  [`${THE_SURFACE}/actions`]: ACTIONS_FIGURES,
  [`${THE_SURFACE}/questions`]: SURFACE_QUESTIONS_FIGURES,
  [`${THE_SURFACE}/queue`]: QUEUE_FIGURES,
  [`${THE_SURFACE}/ledger`]: LEDGER_FIGURES,
};

export function figuresOf(route: string): PageFigures | null {
  return FIGURES_BY_ROUTE[route] ?? null;
}

export function visualRoutes(): string[] {
  return Object.keys(FIGURES_BY_ROUTE);
}
