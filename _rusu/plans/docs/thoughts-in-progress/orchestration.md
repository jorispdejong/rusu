# Orchestration

## What & why

A user runs several projects at once. Each project knows only itself, and an agent in one knows nothing of the others. So nothing sees all of them but the user.

Orchestration is an idea the user is working out, and it is no part of Rusu yet. The user described it as "a place through which I can communicate to all of my projects at once", and as "almost like a personal assistant that manages my projects".

How one project works is held by [for-humans/](../for-humans/README.md). The place where the user meets all of it is held by [the-surface.md](the-surface.md).

## Approach

The design is the page at `/thoughts-in-progress/orchestration`, from `apps/docs/content/90-thoughts-in-progress/01-orchestration.md`. The page says of itself that nothing of it is built. Its figures hide their narrated line. What holds for every design is held by the [README](README.md) of its folder.

The page tells one story, from many things in a life to one place where the user looks. Its figures share one cast: the projects `shop/` and `move-abroad/`, and one-offs such as a passport and an idea for a booking app.

These hold for the design.

- **Orchestration is one layer on top of several projects.** It is initialized in a folder of its own and manages the folders the user picks, wherever they are on the computer. So the user keeps any structure for their projects outside that folder.
- **The folder of orchestration never holds another Rusu project.** This is enforced and not merely advised, so its consequences never have to be dealt with. A remote of the outer repository holds only a pointer to a repository inside it and none of its files. An agent tool such as Claude Code also reads the instructions of the folders above a project, so an agent in a project inside would be told that it is orchestration too.
- **A new project is created beside orchestration,** in the folder that holds `orchestration/`, such as `Development/`. It is a local git repository until it earns a remote.
- **It is a full Rusu project with a template on top.** It has `_rusu/` like any other project, and what it is about is managing the projects of the user. One-offs, the projects it manages and recurring tasks all belong to it.
- **It is an opinionated project template.** From the moment it is copied onto the machine of the user it grows organically, like any Rusu project, and it is free to do whatever is necessary. It gives the base and keeps the growth on good terms, so it takes much of its example from Rusu.
- **The surface is a folder in it,** `surface/`, held by [the-surface.md](the-surface.md).
- **It lives on the machine of the user, and agents come and go in it.** Every agent comes in through `AGENTS.md` and is pointed to the correct places, as in a Rusu project.
- **It is a personal AI assistant that manages the projects of the user.** A project can be software, up to a full company SaaS. It can also be personal, such as moving to a different country or building a career.
- **A to-do lives in its own project.** Booking a mortgage advisor stays in the move to a different country, where its context is.
- **A one-off is a small plan that has no project of its own yet.** It stands in `one-offs/`, as a file such as `register-at-x.md` or as a folder such as `apply-for-visa/`, so it becomes a project with little work.
- **An idea is a one-off the user has not decided on yet,** such as a business idea. Ideas have no folder of their own. Every one-off says whether it is decided, so nothing moves when the user decides. The surface can show the two apart.
- **An undecided one-off is only researched and written about.** It ends as undecided when the user says yes to it or drops it. A dropped one stays, closed, with what the user decided.
- **A one-off can need another one-off.** The two link to each other, and the outcome goes back into the one that needed it.
- **One one-off can hold several subtasks that are done one after another.**
- **`one-offs/` is not the list of what the user has to do.** A to-do is one step in a plan, and it stays in the project or the one-off of that plan. What a project produces, such as the many small tasks of moving to a different country, is managed in that project alone and never becomes a one-off.
- **`one-offs/` belongs to orchestration itself,** for what belongs to no project. It is a part of orchestration and not a managed project, so orchestration writes in it. It has no `_rusu/` and no repository of its own.
- **Something is a project because the user says so.** The user has a handful of projects, and everything else is a one-off. So no test on size, steps or order makes something a project, and orchestration never starts one by itself. Something can be a project when nothing is built, such as moving to a different country.
- **The user upgrades a one-off to a project with one button on the surface.** The one-off goes along as the first plan of the project.
- **The instructions of orchestration define what a one-off and a project are, and not how one becomes the other.** An agent finds the way itself from what is true of each, as [HOW_TO_WRITE_INSTRUCTIONS.md](../../../../engine/docs/HOW_TO_WRITE_INSTRUCTIONS.md) asks of any manual.
- **Scheduling is a core part of orchestration,** for what happens once and for what comes back. It is held by [scheduling.md](scheduling.md).
- **Orchestration sorts what the user throws at it.** A thought that belongs to a project goes to that project, and any other becomes a one-off. The user never has to choose the place.
- **`projects/` holds one small file for each managed project.** The file says where the project is, what it is about and how it stands. The project itself stands elsewhere, so it lies outside the folder an agent of orchestration works in. Orchestration writes the small file and only reads the project.
- **The surface is where the user is needed, and orchestration manages it.** The user looks at the surface, orchestration does the work behind it, and the projects stand below. The surface itself is held by [the-surface.md](the-surface.md).
- **The surface asks the user only for what the user alone can do,** from every project and from every one-off. A to-do an agent can do never asks for the user, so a software project with many open to-dos does not clutter what does.
- **The surface is only the channel between the user and orchestration.** Orchestration and the projects hold what is known, and the surface holds none of it as its own.
- **What is settled goes into its project.** What came of an item goes into its project, and the item leaves the surface. A to-do that is done often has an outcome the project needs, such as the time of an appointment, and orchestration brings it there.
- **An item asks for the user only while it is the turn of the user.** One that waits on somebody else stops asking, and it returns when the user can act on it.
- **Orchestration recommends an answer and the user gives it.** When the user decided something before, the recommendation stands with the question on the surface. Orchestration never sends an answer of its own.
- **Orchestration only reads a project and never writes in it.** Every project has its own rules to follow, so orchestration manages the agents that run in the project and does nothing there itself. Every managed project has Rusu.
- **There are no tickets, because orchestration stands where a ticket system would.** The user throws a thought at it that would otherwise go into a backlog, such as "research if we should switch databases". It spawns an agent in the project for it. The agent comes back to the user through the surface with a question, or folds what it found into the plan folders of the project.
- **A software project is assumed to have Rusu, and not every project is software.** When the user tells orchestration that they want to start a new project, it sets the project up with Rusu by default.
- **The user can still work in one project directly,** with agents in that project.

These are the figures, in the order of the page.

- **One assistant for everything in your life.** Small tasks, bigger plans and big projects stand side by side, with orchestration on top of all of them. The user asks for a shop and a new project is set up, and orchestration reminds the user of the dentist. Projects are only a part of what the assistant does, so this figure never shows projects alone. The user sees it as the place "through which I communicate to all my agents that handle small tasks and big projects".
- **One folder holds it all.** `orchestration/` stands in `Development/` beside the projects. An agent walks through `_rusu/`, `projects/`, `one-offs/` and `surface/`, and each small file in `projects/` leads to its project.
- **Every thought finds its place.** The user has three thoughts. One goes to the shop, one becomes a decided one-off, and one an undecided one-off.
- **Agents do the work.** Orchestration starts an agent in the shop. Its question goes to the surface with a recommendation, and the answer of the user goes into the plan.
- **Only what needs you reaches you.** The to-dos only the user can do rise to the surface, beside a short status of each project. The outcome of one goes back into its project.
- **A one-off becomes a project.** The user presses one button. The idea gets a project beside the others, and its file goes along as the first plan.

## Steps

- [x] Build the page with its figures.
- [ ] The user reviews the figures.

## Open threads

- What else an item can ask of the user beside a to-do, such as an answer to a question or a check of finished work, and whether the surface tells these apart.
- Whether news that asks nothing of the user reaches the surface.
- Whether the user can claim a to-do that an agent could do.
- Whether to-dos get a structure, and which.
- What a personal project without code holds in its plan folders.
- How orchestration keeps track of work it has delegated and that has not come back.
- How far an agent goes on a thought of the user before it comes back.
- How a one-off says whether it is decided, and what else its plan holds.
- Whether orchestration suggests that something becomes a project, and when.
- How many agents work in one project at once.
- What orchestration does with a software project that does not have Rusu yet.
- How the folder of orchestration is laid out on the machine of the user. How it is structured in the repository of Rusu comes later.
- What enforces that the folder of orchestration holds no other Rusu project, and whether the rule holds for every Rusu project.
- When a project earns a remote, and what protects its files until then.
- Whether agents reach the surface through commands, the way the `rusu` binary handles coverage and drift, and whether those commands belong to the surface itself. The user leans towards commands.
- What orchestration remembers beside one-offs, its projects and recurring tasks.
- What wakes orchestration when the user answers on the surface, when an agent finishes or when a recurring task is due.
