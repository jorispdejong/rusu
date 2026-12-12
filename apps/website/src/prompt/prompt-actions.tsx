import type { CSSProperties } from 'react';

import { SiteLinks } from '@/links/site-links';
import { AgentPrompt } from '@/prompt/agent-prompt';

interface PromptActionsProps {
  className: string;
  linkClassName: string;
  style?: CSSProperties;
}

export const PromptActions = ({ className, linkClassName, style }: PromptActionsProps) => (
  <div className={className} style={style}>
    <AgentPrompt />
    <SiteLinks linkClassName={linkClassName} />
  </div>
);
