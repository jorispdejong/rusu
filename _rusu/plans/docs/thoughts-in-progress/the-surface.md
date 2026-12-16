# The Surface

## What & why

Many agents work at once, in several projects. Each one reaches the user in its own chat, so what needs the user waits in as many places as there are agents. The user said "what I miss is that all the agents flow through the same surface".

The surface is an idea the user is working out, and the user needs "to see the idea of the surface worked out in visualizations". It is no part of Rusu. The user said "This has little to do with Rusu as of yet, but maybe that will change as we go along."

How Rusu itself works is held by [for-humans/](../for-humans/README.md). The layer that manages the surface is held by [orchestration.md](orchestration.md).

## Approach

The Surface is the page at `/thoughts-in-progress/the-surface`, from `apps/docs/content/90-thoughts-in-progress/01-the-surface.md`. Its figures live in `src/visual/pages/thoughts-in-progress/the-surface/` and hide their narrated line. The page says of itself that it is a design in progress and that nothing of it is built. What holds for every design is held by the [README](README.md) of its folder.

The surface is one place where everything that needs the user arrives, and from which the user reaches every project. [Orchestration](orchestration.md) manages it: it brings what needs the user onto the surface and takes the answer back. The surface itself does not start, resume or manage the sessions of agents. The user said of an earlier design that it went "a bit overboard when it came to tying agent sessions into the mix".

The user wants it to be a full dashboard, "the single place through which I interact". It is more than a list of what needs the user.

The page tells the idea in two directions, with one scene shared by both figures: projects with an agent in each, the surface, and the user.

- **Every agent reaches you in one place.** What three agents in three projects need from the user travels onto the surface, each naming the project it came from. The user answers there, and each answer travels back to its project.
- **A thought goes the other way.** The user puts a thought on the surface. The project it belongs to takes it, and an agent there works it out in the plan folders as a plan that is not decided yet, asking nothing back. What it found comes back as a turn on the same item, and the answer of the user goes into the plan.

The user steers in small steps after seeing each result, so a figure is built and shown before the next one is shaped.

## Steps

- [x] Build the page with its two figures.
- [ ] The user reviews the figures.

## Open threads

- Which parts the dashboard has, and which of them asks for the attention of the user.
- Whether the surface is also the memory of orchestration, so orchestration keeps no state of its own.
- How a question reaches the surface when an agent that orchestration did not start raises it.
- The figures and the text of the page show a list of items and not a dashboard.
- What an item on the surface is: its form, its turns and its outcome.
- Where an item lives while it is in motion. What came of it goes into its project.
- How orchestration knows which project a thought belongs to.
- The figures do not show orchestration between the surface and the projects.
- Whether the surface becomes a part of Rusu.
