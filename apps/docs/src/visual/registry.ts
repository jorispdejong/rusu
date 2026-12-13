import type { ComponentType } from 'react';

import type { FigureBinding } from './bind-figures';
import { CONVENTIONS_FIGURES } from './pages/conventions/figures';
import { GIT_FIGURES } from './pages/git/figures';
import { HOW_RUSU_WORKS_FIGURES } from './pages/how-rusu-works/figures';
import { A_PLAN_PAGE_FIGURES } from './pages/how-rusu-works/plan-folders/a-plan/figures';
import { PLAN_FOLDERS_FIGURES } from './pages/how-rusu-works/plan-folders/figures';
import { GIT_PAGE_FIGURES } from './pages/how-rusu-works/plan-folders/git/figures';
import { MEMORY_AND_QUESTIONS_PAGE_FIGURES } from './pages/how-rusu-works/plan-folders/memory-and-questions/figures';
import { PLANS_BOUND_TO_CODE_PAGE_FIGURES } from './pages/how-rusu-works/plan-folders/plans-bound-to-code/figures';
import { SESSION_PAGE_FIGURES } from './pages/how-rusu-works/plan-folders/session/figures';
import { WHAT_IS_TRUE_NOW_PAGE_FIGURES } from './pages/how-rusu-works/plan-folders/what-is-true-now/figures';
import { HOW_TO_WRITE_INSTRUCTIONS_FIGURES } from './pages/how-to-write-instructions/figures';
import { INSIDE_FIGURES } from './pages/inside/figures';
import { INSTALL_FIGURES } from './pages/install/figures';
import { PROJECT_INSTRUCTIONS_FIGURES } from './pages/project-instructions/figures';
import { RECURSIVE_PLANNING_FIGURES } from './pages/recursive-planning/figures';
import { SELF_MAINTENANCE_FIGURES } from './pages/self-maintenance/figures';
import { SESSION_FIGURES } from './pages/session/figures';

export type PageFigures = FigureBinding<ComponentType>[];

const FIGURES_BY_ROUTE: Record<string, PageFigures> = {
  '/how-rusu-works': HOW_RUSU_WORKS_FIGURES,
  '/how-rusu-works/plan-folders': PLAN_FOLDERS_FIGURES,
  '/how-rusu-works/plan-folders/a-plan': A_PLAN_PAGE_FIGURES,
  '/how-rusu-works/plan-folders/what-is-true-now': WHAT_IS_TRUE_NOW_PAGE_FIGURES,
  '/how-rusu-works/plan-folders/memory-and-questions': MEMORY_AND_QUESTIONS_PAGE_FIGURES,
  '/how-rusu-works/plan-folders/plans-bound-to-code': PLANS_BOUND_TO_CODE_PAGE_FIGURES,
  '/how-rusu-works/plan-folders/session': SESSION_PAGE_FIGURES,
  '/how-rusu-works/plan-folders/git': GIT_PAGE_FIGURES,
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
