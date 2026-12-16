# The Surface

## What & why

Many agents work at once, in several projects. Each one reaches the user in its own chat, so what needs the user waits in as many places as there are agents. The user said "what I miss is that all the agents flow through the same surface".

The surface is an idea the user is working out, and the user needs "to see the idea of the surface worked out in visualizations". It is no part of Rusu. The user said "This has little to do with Rusu as of yet, but maybe that will change as we go along."

How Rusu itself works is held by [for-humans/](../for-humans/README.md). The layer that manages the surface is held by [orchestration.md](orchestration.md).

## Approach

The Surface is the page at `/thoughts-in-progress/the-surface`, from `apps/docs/content/90-thoughts-in-progress/01-the-surface.md`. Its figures live in `src/visual/pages/thoughts-in-progress/the-surface/` and hide their narrated line. The page says of itself that it is a design in progress and that nothing of it is built. What holds for every design is held by the [README](README.md) of its folder.

The surface is one place where everything that needs the user arrives, and from which the user reaches every project. [Orchestration](orchestration.md) manages it: it brings what needs the user onto the surface and takes the answer back. The surface itself does not start, resume or manage the sessions of agents. The user said of an earlier design that it went "a bit overboard when it came to tying agent sessions into the mix".

The user wants it to be a full dashboard, "the single place through which I interact". It is the place where the user looks to see what orchestration has been up to.

These hold for the design.

- **The surface is the communication channel between the user and orchestration.** It is not the memory of orchestration.
- **Everything on it is an item or a board.** An item goes back and forth, such as a question, a request or a to-do. It is asynchronous, and it ends when it is settled. A board goes from orchestration to the user, such as a dashboard or a status update. It stays, and it is renewed on a schedule, such as daily, or on demand.
- **A board is fully free.** The user asks for any board they want to see, about anything in a project, and no fixed set of building blocks limits it.
- **Every project has a short status,** so the user sees at a glance where each one stands.
- **It runs on the machine of the user,** as orchestration does, so it needs no deployment and no authentication.
- **It is a self-contained app in the folder of orchestration, and it can be changed on demand.** It is a project template of its own that is tied to orchestration. It has no `_rusu/` and no repository of its own, so its plans stand in the `_rusu/` of orchestration. The user can change anything in it, such as its layout or what it holds beside items and boards.
- **It is a full personal app.** The user has a Next.js app in mind, like `apps/docs`, with server routes as its backend.
- **It grows with use.** More is needed later than can be predicted.

The page tells the idea in two directions, with one scene shared by both figures: projects with an agent in each, the surface, and the user.

- **Every agent reaches you in one place.** What three agents in three projects need from the user travels onto the surface, each naming the project it came from. The user answers there, and each answer travels back to its project.
- **A thought goes the other way.** The user puts a thought on the surface. The project it belongs to takes it, and an agent there works it out in the plan folders as a plan that is not decided yet, asking nothing back. What it found comes back as a turn on the same item, and the answer of the user goes into the plan.

The user steers in small steps after seeing each result, so a figure is built and shown before the next one is shaped.

## Steps

- [x] Build the page with its two figures.
- [ ] The user reviews the figures.

## Open threads

- Which parts the surface has, and which of them asks for the attention of the user.
- What ties the surface to orchestration, so it can change freely and orchestration still reaches the user.
- How a free board is made and shown, so a broken one leaves the rest of the surface working.
- How the user reaches the surface away from the machine.
- Where the numbers behind a board are kept, so it shows progress over time.
- How a question reaches the surface when an agent that orchestration did not start raises it.
- The figures and the text of the page show a list of items and not a dashboard.
- What an item on the surface is: its form, its turns and its outcome.
- Where an item lives while it is in motion. What came of it goes into its project.
- How orchestration knows which project a thought belongs to.
- The figures do not show orchestration between the surface and the projects.
- Whether the surface becomes a part of Rusu.
