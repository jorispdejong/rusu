# The Surface

## What & why

Many agents work at once, in several projects. Each one reaches the user in its own chat, so what needs the user waits in as many places as there are agents. The user said "what I miss is that all the agents flow through the same surface".

The surface is an idea the user is working out. It is a part of Orchestration. It is no part of Rusu. The user said "This has little to do with Rusu as of yet, but maybe that will change as we go along."

How Rusu itself works is held by [for-humans/](../for-humans/README.md). The layer that manages the surface is held by [orchestration.md](orchestration.md).

## Approach

The design is the page at `/ideas/orchestration/the-surface`, from `apps/docs/content/90-ideas/01-orchestration/02-the-surface.md`. The page shows how the user reaches the surface away from the machine, and leads to the pages of its parts. What the surface does within orchestration is drawn on the page of [orchestration.md](orchestration.md).

The surface is one place where everything that needs the user arrives, and from which the user reaches every project. [Orchestration](orchestration.md) manages it: it brings what needs the user onto the surface and takes the answer back. The surface itself does not start, resume or manage the sessions of agents. The user said of an earlier design that it went "a bit overboard when it came to tying agent sessions into the mix".

The user wants it to be a full dashboard, "the single place through which I interact". It is the place where the user looks to see what orchestration has been up to.

The surface answers three questions of the user.

- **What should I know?** The briefing answers it, held by [briefing.md](briefing.md).
- **What needs me?** Your turn answers it, held by [your-turn.md](your-turn.md).
- **How does everything stand?** The dashboard answers it, held by [dashboard.md](dashboard.md). The history under it is held by [ledger.md](ledger.md).

These hold for the design.

- **A question of a project stays in that project,** because orchestration only reads a project.
- **The surface is the communication channel between the user and orchestration.** It is not the memory of orchestration. It keeps what was said on it, so the user can look back, and what came of it goes into the project.
- **Everything on it is an item or a board.** An item goes back and forth, such as a question, a request or a to-do. It is asynchronous, and it ends when it is settled. A board goes from orchestration to the user, such as a briefing, a dashboard or a status update. It stays, and it is renewed on a schedule, such as daily, or on demand.
- **It runs on the machine of the user,** as orchestration does, so it needs no deployment and no authentication.
- **The user reaches it from a phone through Tailscale.** Tailscale joins the machine and the phone in one private network, and the surface has a fixed address in it. The surface is never on the public internet, so anyone outside the network reaches nothing.
- **The phone shows the surface of the machine and holds nothing of its own.** An answer given on the phone goes into the project on the machine.
- **The machine stays on and awake,** because the surface is out of reach while it sleeps.
- **It is a self-contained app in the folder of orchestration, and it can be changed on demand.** It is a project template of its own that is tied to orchestration. It has no `_rusu/` and no repository of its own, so its plans stand in the `_rusu/` of orchestration. The user can change anything in it, such as its layout or what it holds beside items and boards.
- **It is a full personal app.** The user has a Next.js app in mind, like `apps/docs`, with server routes as its backend.
- **It grows with use.** More is needed later than can be predicted.

Two directions run through it.

- **Every agent reaches the user in one place.** What agents in several projects need from the user arrives on the surface, each naming the project it came from. The user answers there, and each answer travels back to its project.
- **A thought goes the other way.** The user starts an item with the "New" button. The project it belongs to takes it, and an agent there works it out in the plan folders as a plan that is not decided yet, asking nothing back. What it found comes back as a turn on the same item, and the answer of the user goes into the plan.

These are the figures, in the order of the page.

- **Your machine, within reach.** The surface runs on the machine, inside `orchestration/`. Tailscale puts the machine and the phone in one network, and the phone opens the surface. The way of anyone else ends at a wall.
- **You answer from anywhere.** An agent in `move-abroad/` has a question. It goes onto the surface and shows on the phone. The user answers there, the answer goes into the plan, and the question leaves the surface and the phone.

## Steps

- [x] Build the page with the figures of reaching the surface.
- [ ] The user reviews the figures.
- [~] Work out what the surface holds, in the plans of its parts.
- [ ] Work out how the surface is tied to orchestration.

## Open threads

- What ties the surface to orchestration, so it can change freely and orchestration still reaches the user.
- Whether the surface asks for a login beside the private network, since whoever holds an unlocked phone of the user can open it and through it direct agents.
- What starts the surface again after the machine restarts.
- How the user hears of a new item while the surface is closed on the phone.
- How orchestration knows which project a thought belongs to.
- Whether the surface becomes a part of Rusu.
