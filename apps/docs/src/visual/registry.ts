import type { ComponentType } from 'react';

import type { FigureBinding } from './bind-figures';
import { CONVENTIONS_FIGURES } from './pages/conventions/figures';
import { GIT_FIGURES } from './pages/git/figures';
import { SESSION_PAGE_FIGURES } from './pages/how-rusu-works/a-session/figures';
import { HOW_RUSU_WORKS_FIGURES } from './pages/how-rusu-works/figures';
import { INSTALLATION_PAGE_FIGURES } from './pages/how-rusu-works/installation/figures';
import { LIBRARY_PAGE_FIGURES } from './pages/how-rusu-works/library/figures';
import { MAINTAINING_IT_PAGE_FIGURES } from './pages/how-rusu-works/maintaining-it/figures';
import { KEEPING_THE_INSTRUCTIONS_TRUE_PAGE_FIGURES } from './pages/how-rusu-works/maintaining-it/keeping-the-instructions-true/figures';
import { HOW_TO_WRITE_INSTRUCTIONS_PAGE_FIGURES } from './pages/how-rusu-works/maintaining-it/keeping-the-instructions-true/how-to-write-instructions/figures';
import { KEEPING_THE_PLANS_TRUE_PAGE_FIGURES } from './pages/how-rusu-works/maintaining-it/keeping-the-plans-true/figures';
import { MEMORY_PAGE_FIGURES } from './pages/how-rusu-works/maintaining-it/keeping-the-plans-true/memory/figures';
import { WHAT_IS_TRUE_NOW_PAGE_FIGURES } from './pages/how-rusu-works/maintaining-it/keeping-the-plans-true/what-is-true-now/figures';
import { PLANS_BOUND_TO_CODE_PAGE_FIGURES } from './pages/how-rusu-works/maintaining-it/keeping-the-plans-true/when-the-code-changes/figures';
import { QUESTIONS_PAGE_FIGURES } from './pages/how-rusu-works/maintaining-it/questions/figures';
import { GIT_PAGE_FIGURES } from './pages/how-rusu-works/maintaining-it/sharing-the-project/figures';
import { USING_IT_PAGE_FIGURES } from './pages/how-rusu-works/using-it/figures';
import { HOW_TO_WORK_PAGE_FIGURES } from './pages/how-rusu-works/using-it/how-to-work/figures';
import { WHERE_TO_START_PAGE_FIGURES } from './pages/how-rusu-works/using-it/where-to-start/figures';
import { WHERE_TO_WORK_PAGE_FIGURES } from './pages/how-rusu-works/using-it/where-to-work/figures';
import { COMMANDS_PAGE_FIGURES } from './pages/how-rusu-works/what-a-project-holds/engine/commands/figures';
import { ENGINE_PAGE_FIGURES } from './pages/how-rusu-works/what-a-project-holds/engine/figures';
import { HOOKS_PAGE_FIGURES } from './pages/how-rusu-works/what-a-project-holds/engine/hooks/figures';
import { MANUALS_PAGE_FIGURES } from './pages/how-rusu-works/what-a-project-holds/engine/manuals/figures';
import { WHAT_A_PROJECT_HOLDS_PAGE_FIGURES } from './pages/how-rusu-works/what-a-project-holds/figures';
import { A_PLAN_PAGE_FIGURES } from './pages/how-rusu-works/what-a-project-holds/plan-folders/a-plan/figures';
import { PLAN_FOLDERS_FIGURES } from './pages/how-rusu-works/what-a-project-holds/plan-folders/figures';
import { CONVENTIONS_PAGE_FIGURES } from './pages/how-rusu-works/what-a-project-holds/project-instructions/conventions/figures';
import { PROJECT_INSTRUCTIONS_PAGE_FIGURES } from './pages/how-rusu-works/what-a-project-holds/project-instructions/figures';
import { USER_INSTRUCTIONS_PAGE_FIGURES } from './pages/how-rusu-works/what-a-project-holds/user-instructions/figures';
import { HOW_TO_WRITE_INSTRUCTIONS_FIGURES } from './pages/how-to-write-instructions/figures';
import { INSIDE_FIGURES } from './pages/inside/figures';
import { INSTALL_FIGURES } from './pages/install/figures';
import { PROJECT_INSTRUCTIONS_FIGURES } from './pages/project-instructions/figures';
import { RECURSIVE_PLANNING_FIGURES } from './pages/recursive-planning/figures';
import { SELF_MAINTENANCE_FIGURES } from './pages/self-maintenance/figures';
import { SESSION_FIGURES } from './pages/session/figures';

export type PageFigures = FigureBinding<ComponentType>[];

const HOLDS = '/how-rusu-works/what-a-project-holds';
const USING = '/how-rusu-works/using-it';
const MAINTAINING = '/how-rusu-works/maintaining-it';

const FIGURES_BY_ROUTE: Record<string, PageFigures> = {
  '/how-rusu-works': HOW_RUSU_WORKS_FIGURES,
  [HOLDS]: WHAT_A_PROJECT_HOLDS_PAGE_FIGURES,
  [`${HOLDS}/engine`]: ENGINE_PAGE_FIGURES,
  [`${HOLDS}/engine/manuals`]: MANUALS_PAGE_FIGURES,
  [`${HOLDS}/engine/hooks`]: HOOKS_PAGE_FIGURES,
  [`${HOLDS}/engine/commands`]: COMMANDS_PAGE_FIGURES,
  [`${HOLDS}/plan-folders`]: PLAN_FOLDERS_FIGURES,
  [`${HOLDS}/plan-folders/a-plan`]: A_PLAN_PAGE_FIGURES,
  [`${HOLDS}/project-instructions`]: PROJECT_INSTRUCTIONS_PAGE_FIGURES,
  [`${HOLDS}/project-instructions/conventions`]: CONVENTIONS_PAGE_FIGURES,
  [`${HOLDS}/user-instructions`]: USER_INSTRUCTIONS_PAGE_FIGURES,
  [USING]: USING_IT_PAGE_FIGURES,
  [`${USING}/where-to-start`]: WHERE_TO_START_PAGE_FIGURES,
  [`${USING}/where-to-work`]: WHERE_TO_WORK_PAGE_FIGURES,
  [`${USING}/how-to-work`]: HOW_TO_WORK_PAGE_FIGURES,
  [MAINTAINING]: MAINTAINING_IT_PAGE_FIGURES,
  [`${MAINTAINING}/keeping-the-plans-true`]: KEEPING_THE_PLANS_TRUE_PAGE_FIGURES,
  [`${MAINTAINING}/keeping-the-plans-true/what-is-true-now`]: WHAT_IS_TRUE_NOW_PAGE_FIGURES,
  [`${MAINTAINING}/keeping-the-plans-true/memory`]: MEMORY_PAGE_FIGURES,
  [`${MAINTAINING}/keeping-the-plans-true/when-the-code-changes`]: PLANS_BOUND_TO_CODE_PAGE_FIGURES,
  [`${MAINTAINING}/keeping-the-instructions-true`]: KEEPING_THE_INSTRUCTIONS_TRUE_PAGE_FIGURES,
  [`${MAINTAINING}/keeping-the-instructions-true/how-to-write-instructions`]: HOW_TO_WRITE_INSTRUCTIONS_PAGE_FIGURES,
  [`${MAINTAINING}/questions`]: QUESTIONS_PAGE_FIGURES,
  [`${MAINTAINING}/sharing-the-project`]: GIT_PAGE_FIGURES,
  '/how-rusu-works/a-session': SESSION_PAGE_FIGURES,
  '/how-rusu-works/library': LIBRARY_PAGE_FIGURES,
  '/how-rusu-works/installation': INSTALLATION_PAGE_FIGURES,
  '/inside': INSIDE_FIGURES,
  '/inside/install': INSTALL_FIGURES,
  '/inside/recursive-planning': RECURSIVE_PLANNING_FIGURES,
  '/inside/self-maintenance': SELF_MAINTENANCE_FIGURES,
  '/inside/self-maintenance/how-to-write-instructions': HOW_TO_WRITE_INSTRUCTIONS_FIGURES,
  '/inside/recursive-planning/session': SESSION_FIGURES,
  '/inside/recursive-planning/git': GIT_FIGURES,
  '/inside/project-instructions/conventions': CONVENTIONS_FIGURES,
  '/inside/project-instructions': PROJECT_INSTRUCTIONS_FIGURES,
};

export function figuresOf(route: string): PageFigures | null {
  return FIGURES_BY_ROUTE[route] ?? null;
}

export function visualRoutes(): string[] {
  return Object.keys(FIGURES_BY_ROUTE);
}
