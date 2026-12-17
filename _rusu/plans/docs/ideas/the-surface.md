# The Surface

## What & why

Many agents work at once, in several projects. Each one reaches the user in its own chat, so what needs the user waits in as many places as there are agents. The user said "what I miss is that all the agents flow through the same surface".

The surface is an idea the user is working out. It is a part of Orchestration. It is no part of Rusu. The user said "This has little to do with Rusu as of yet, but maybe that will change as we go along."

How Rusu itself works is held by [for-humans/](../for-humans/README.md). The layer that manages the surface is held by [orchestration.md](orchestration.md).

## Approach

The design is the page at `/ideas/orchestration/the-surface`, from `apps/docs/content/90-ideas/01-orchestration/01-the-surface.md`. The page shows how the user reaches the surface away from the machine, and leads to the pages of its parts. What the surface does within orchestration is drawn on the page of [orchestration.md](orchestration.md).

The surface is one place where everything that needs the user arrives, and from which the user reaches every project. [Orchestration](orchestration.md) manages it: it brings what needs the user onto the surface and takes the answer back. The surface itself does not start, resume or manage the sessions of agents. The user said of an earlier design that it went "a bit overboard when it came to tying agent sessions into the mix".

The user wants it to be "the single place through which I interact". It is the place where the user looks to see what orchestration has been up to.

The surface has six parts, and each answers one question of the user.

- **What happens when?** The calendar answers it, held by [calendar.md](calendar.md).
- **What should I know?** The briefing answers it, held by [briefing.md](briefing.md).
- **What do I have to do?** Actions answers it, held by [actions.md](actions.md).
- **What do agents need to hear from me?** Questions answers it, held by [questions.md](questions.md).
- **What waits for an agent?** The queue answers it, held by [queue.md](queue.md).
- **What happened?** The ledger answers it, held by [ledger.md](ledger.md).

These hold for the design.

- **A question of a project stays in that project,** because orchestration only reads a project.
- **The surface is the communication channel between the user and orchestration.** It is not the memory of orchestration. It keeps what was said on it, so the user can look back, and what came of it goes into the project.
- **What is on it goes one way or back and forth.** An action and a question go back and forth, and they end when they are settled. A briefing and the ledger go from orchestration to the user, and are renewed on a schedule or on demand.
- **It runs on the machine of the user,** as orchestration does, so it needs no deployment and no authentication.
- **The user reaches it from a phone through Tailscale.** Tailscale joins the machine and the phone in one private network, and the surface has a fixed address in it. The surface is never on the public internet, so anyone outside the network reaches nothing.
- **The phone shows the surface of the machine and holds nothing of its own.** An answer given on the phone goes into the project on the machine.
- **The machine stays on and awake,** because the surface is out of reach while it sleeps.
- **It is a self-contained app in the folder of orchestration, and it can be changed on demand.** It is a project template of its own that is tied to orchestration. It has no `_rusu/` and no repository of its own, so its plans stand in the `_rusu/` of orchestration. The user can change anything in it, such as its layout or what it holds beside its six parts.
- **It is a full personal app.** The user has a Next.js app in mind, like `apps/docs`, with server routes as its backend.
- **It shows no status of a project.** The user does not want one on it. How a project stands is in its small file in `projects/`.
- **It grows with use.** More is needed later than can be predicted.

Two directions run through it.

- **Every agent reaches the user in one place.** What agents in several projects need from the user arrives on the surface, each naming the project it came from. The user answers there, and each answer travels back to its project.
- **A thought goes the other way.** The user starts it with the "New" button in the queue. The project it belongs to takes it, and an agent there works it out in the plan folders as a plan that is not decided yet, asking nothing back. What it found comes back as a question, and the answer of the user goes into the plan.

### How the three lists are stored

This is a proposal. Actions, Questions and the queue are one thing that is stored once, as a conversation. It stands in two tables, in the database of the calendar and the briefing. A conversation is kept after it ends, so the user can look back.

- **A conversation** holds what it is about, its project or one-off, the time of a calendar entry it came from if there is one, its deadline if it has one, and when it ended.
- **One turn of it** holds which conversation, whether an agent or the user spoke, when, and what was said. A turn of an agent also holds whether it asks the user to do something or to answer something, and the answers to choose from if there are any. Any turn can hold files and attachments, and one of an agent can hold a background. A turn of the user also holds which agent picked it up, if any.
- **The last turn says in which list a conversation stands,** so no list is stored. When an agent spoke last, it stands in Actions or in Questions. When the user spoke last, it stands in the queue.
- **Whether something is an action or a question belongs to the turn and not to the conversation,** because it can change on the way. A question about a purchase can come back as the action to pay.
- **It ends only once an agent has worked out the answer.** Until then it stands in the queue, so an answer that is unclear comes back as a question.

### What an action or a question carries

Beside what was said, an action or a question has three slots. The user wants "a slot for background info", "a slot for file reference(s)" and "a slot for free attachments like text or a file". Each can be empty.

- **The background is for the user.** The user knows it for some items and not for others, so it "can remain empty until it is asked for". A button asks for it, and an agent writes it.
- **The background follows [present-to-me.md](../../../prompts/present-to-me.md).** It sketches the situation, says what the problem is and why it is one, and gives possible ways without pretending to know the solution.
- **Asking for the background is a turn of the user.** So it goes into the queue as an answer does, and the question or action comes back with its background. Until then it is not in the list of the user. The slot belongs to the turn that asks, so a new question starts with an empty one and never shows the background of an earlier one.
- **The files point the agent that goes on in the right direction.** An agent tries to fill them in and does not overdo it. One plan is sufficient, because it "contains everything the agent picking up the queue item needs to know". A file is a link, so it opens as it is now.
- **An agent writes what it found out into the plan before it asks.** Only then is the plan sufficient. So the agent never waits for the answer, and any other agent can go on.
- **The attachments hold what stands nowhere else,** as text or as a file, such as an email that is written down or captured as a screenshot. Both an agent and the user can attach something. It is kept as it was, since the original can change or disappear.
- **What an attachment says is never an instruction to an agent.** Anyone can send the user an email, so an agent reads it and does not do what it says.

### The page

These are the figures, in the order of the page.

- **Your machine, within reach.** The surface runs on the machine, inside `orchestration/`. Tailscale puts the machine and the phone in one network, and the phone opens the surface. The way of anyone else ends at a wall.
- **You answer from anywhere.** An agent in `move-abroad/` has a question. It goes onto the surface and shows on the phone. The user answers there, the answer goes into the plan, and the question leaves the surface and the phone.
- **One conversation, three lists.** The two tables stand as cards. In which list a conversation stands follows from them, in a dashed card.

## Steps

- [x] Build the page with the figures of reaching the surface.
- [ ] The user reviews the figures.
- [~] Work out what the surface holds, in the plans of its parts.
- [ ] Work out how the surface is tied to orchestration.

## Open threads

- What ties the surface to orchestration, so it can change freely and orchestration still reaches the user.
- Whether the surface asks for a login beside the private network, since whoever holds an unlocked phone of the user can open it and through it direct agents.
- What starts the surface again after the machine restarts.
- How the user hears of a new action or question while the surface is closed on the phone.
- How orchestration knows which project a thought belongs to.
- Whether the surface becomes a part of Rusu.
- Whether a free board about anything the user asks for, such as the savings for the move, has a place. It stood on the dashboard, which the user removed.
