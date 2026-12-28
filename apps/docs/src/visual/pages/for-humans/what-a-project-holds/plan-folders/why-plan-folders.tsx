import { Figure } from '@/figure/frame/figure';
import { FigureTurns } from '@/figure/together/figure-turns';

import { A_COLD_AGENT_CONTINUES } from './a-cold-agent-continues';
import { A_PLACE_TO_PLAN } from './a-place-to-plan';
import { KEPT_IN_SYNC_WITH_THE_CODE } from './kept-in-sync-with-the-code';
import { NEED_WIDTH, type Need } from './need';
import { SEVERAL_AGENTS_NEED_STRUCTURE } from './several-agents-need-structure';

const NEEDS: Need[] = [
  A_PLACE_TO_PLAN,
  A_COLD_AGENT_CONTINUES,
  SEVERAL_AGENTS_NEED_STRUCTURE,
  KEPT_IN_SYNC_WITH_THE_CODE,
];

export const WhyPlanFolders = () => (
  <FigureTurns
    turns={NEEDS.map(({ name, label, summary, steps, height, Drawing }) => ({
      name,
      figure: (
        <Figure
          label={label}
          summary={summary}
          steps={steps}
          wide={{ width: NEED_WIDTH, height, drawing: <Drawing /> }}
          tall={{ width: NEED_WIDTH, height, drawing: <Drawing /> }}
          isNarrated={false}
        />
      ),
    }))}
  />
);
