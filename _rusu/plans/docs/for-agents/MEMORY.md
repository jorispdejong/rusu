# Memory

## A page for agents holds no figure

The pages for agents are text that an agent can read and act on. A person may read them too. **Why:** the user said the docs will be "mainly for agents", that their main paths "should thus be text-heavy or at least agent-consumable", and that "visualizations are generally harder for an agent to consume". **Mistake it prevents:** putting a figure, a diagram or an animation in a page for agents, or writing one for a person at the cost of an agent.

## The pages for agents stop where `rusu init` takes over

The pages cover only what comes before a project holds `_rusu/`. **Why:** the user agreed to this scope, because the output of the command and the manuals in the project carry everything after it, and a second copy goes stale. **Mistake it prevents:** adding pages on the setup, the plan folders or daily work because the part looks thin beside For humans.

## An agent does not refuse existing code

The agent explains what Rusu does not do for a project that holds code, and the user decides whether to go on. **Why:** the user chose this over having the agent stop, although For humans says that existing projects are skipped for now. **Mistake it prevents:** telling an agent to stop, or letting it install there without a word.
