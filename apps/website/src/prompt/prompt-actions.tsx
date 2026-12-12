import { SiteLinks } from '@/links/site-links';
import { AgentPrompt } from '@/prompt/agent-prompt';

interface PromptActionsProps {
  className: string;
  linkClassName: string;
}

export const PromptActions = ({ className, linkClassName }: PromptActionsProps) => (
  <div className={className}>
    <AgentPrompt />
    <SiteLinks linkClassName={linkClassName} />
  </div>
);
