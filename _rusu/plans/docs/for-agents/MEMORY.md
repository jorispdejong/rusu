# Memory

## A page for agents holds no figure

A page for agents is text alone, also where a person would be helped by a drawing. **Why:** the user said the docs will be "mainly for agents", that their main paths "should thus be text-heavy or at least agent-consumable", and that "visualizations are generally harder for an agent to consume". **Mistake it prevents:** putting a figure, a diagram or an animation in a page for agents, or writing one for a person at the cost of an agent.

## An agent does not refuse existing code

The agent explains what Rusu does not do for a project that holds code, and the user decides whether to go on. **Why:** the user chose this over having the agent stop, although For humans says that existing projects are skipped for now. **Mistake it prevents:** telling an agent to stop, or letting it install there without explaining this first.

## Only a page for agents has the copy control

A page of For humans or of Ideas has no control that hands out its Markdown, although that Markdown is served. **Why:** the user said these pages are "only for users to understand how Rusu works under the hood". **Mistake it prevents:** adding the control to every page so the parts match.

## Only the check with the site keeps the Markdown from a person

A plain address has two answers, and a cache checks with the site before it hands out either. **Why:** a page built ahead of time goes out with the `Vary` of Next.js, which replaces any `Vary` that `next.config.ts` sets. So a cache cannot tell that an agent gets another answer than a person. **Mistake it prevents:** letting a cache keep a page for longer, or setting a `Vary` on `Accept` and `User-Agent` in `next.config.ts` and trusting it to separate the two answers.
