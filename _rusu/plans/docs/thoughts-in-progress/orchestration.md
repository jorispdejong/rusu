# Orchestration

## What & why

A user runs several projects at once. Each project knows only itself, and an agent in one knows nothing of the others. So nothing sees all of them but the user.

Orchestration is an idea the user is working out, and it is no part of Rusu yet. The user described it as "a place through which I can communicate to all of my projects at once", and as "almost like a personal assistant that manages my projects".

How one project works is held by [for-humans/](../for-humans/README.md). One place where everything that waits for the user arrives is held by [the-surface.md](the-surface.md).

## Approach

The design is the page at `/thoughts-in-progress/orchestration`, from `apps/docs/content/90-thoughts-in-progress/02-orchestration.md`. The page says of itself that nothing of it is built. Its figures hide their narrated line. What holds for every design is held by the [README](README.md) of its folder.

The page starts from the very basics, which is why a user might want something on top of several projects. The mechanics come after the idea stands. The user steers in small steps after seeing each result, so a figure is built and shown before the next one is shaped.

These hold for the design.

- **Orchestration is one layer on top of several projects.** It is a single folder, "completely separate from the children in it". It uses many ideas of Rusu and leaves out what it does not need.
- **It is a personal AI assistant that manages the projects of the user.** A project can be software, up to a full company SaaS. It can also be personal, such as moving to a different country or building a career.
- **A to-do lives in its own project.** Booking a mortgage advisor stays in the move to a different country, where its context is.
- **Errands is the project for one-off tasks,** the ones that belong to no other project.
- **"Needs you" is a part of orchestration on top of all the projects, where the user is needed.** It is a view and not a place. It shows the to-dos that only the user can do, from every project, errands included. A to-do an agent can do stays in its project, so a software project with many open to-dos does not clutter it. Nothing is copied, so a to-do that is done there is done in its project.
- **A software project is assumed to have Rusu, and not every project is software.** When the user tells orchestration that they want to start a new project, it sets the project up with Rusu by default.
- **The user can still work in one project directly,** with agents in that project.

The first figure shows a software project with Rusu in it, a personal project and errands. Each has to-dos, in ink when only the user can do them and in coral when an agent can. Orchestration appears on top with "needs you" in it, and the to-dos of the user show there while those of the agents stay. The user does one, and it is done in both.

## Steps

- [x] Build the page with its first figure.
- [ ] The user reviews the first figure.

## Open threads

- Whether the questions of agents stand in "needs you" beside the to-dos, and whether the two are told apart.
- Whether "needs you" shows a to-do that has to wait for something else first.
- Whether the user can claim a to-do that an agent could do.
- Whether to-dos get a structure, and which.
- What a personal project holds, since it has no code and may have no Rusu.
- What orchestration does with a software project that does not have Rusu yet.
- How a request of the user reaches a project, and who starts an agent there.
- What orchestration itself remembers.
- Which parts of Rusu it uses and which it leaves out.
- How it relates to [The Surface](the-surface.md).
