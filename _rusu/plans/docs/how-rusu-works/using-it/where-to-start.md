# Where to start

## What & why

An agent arrives knowing nothing, and has to learn where to begin. The pages of What a project holds name the instructions and the plan folders, each on its own. A reader does not yet see how an agent moves through them. This plan holds the page at `/how-rusu-works/using-it/where-to-start`, from `content/80-how-rusu-works/02-using-it/01-where-to-start.md`. The manual it explains is `engine/root/AGENTS.md`. The kinds of instructions are held by [user-instructions.md](../what-a-project-holds/user-instructions.md), and what every page of the section holds to by the [README](../README.md).

## Approach

The user named the parts of the instructions, and what they are together.

- **The front door** is `AGENTS.md`.
- **The Rusu engine** is recursive planning and self-maintenance.
- **The project-specific part** is `PROJECT.md` and the conventions.
- **The user-specific part** is the user instructions, held by `USER.md`. Their design is held by [user-instructions.md](../../../engine/user-instructions.md).

The user said "Everything an agent reads in the project goes through those instructions." That sentence is the message of the page.

The page has one figure, under the heading Everything goes through the instructions. Its figures live in `src/visual/pages/how-rusu-works/using-it/where-to-start/`.

### Everything goes through the instructions

The figure shows how the instructions flow, in the user's words.

- **The project and `_rusu/` are split.** The user said "I want a split between the project and _rusu inside the project. AGENTS.md is outside _rusu, but the instructions are inside." So `_rusu/` is drawn as a folder inside the project. The front door and the project's own code stand in the project outside the folder. The instructions and the plan folders stand inside it.
- **The agent starts at the front door.** It "starts at the front door and reads AGENTS.md".
- **The door leads to three things.** "Then, the agent reads recursive planning and PROJECT.md." The user later gave the intuition "that agents.md should point to the recursive planning instructions the project.md file and an additional user.md file", and asked to "add the user instructions to the instructions page". A line runs from the door to each of the three. `USER.md` stands in an outline of its own, above the project's, and no line runs on from it.
- **The code is reached through the plan folders.** "From recursive planning it goes to the plan folders and from the plan folders it goes to the project code." A line runs from recursive planning to the plan folders, and one from the plan folders to the code.
- **`PROJECT.md` leads to the project, and optionally on.** "From PROJECT.md it learns about the high-level project and it goes optionally through conventions." The way from `PROJECT.md` to the conventions is dotted, because it is taken only when a convention applies.
- **The engine holds self-maintenance too.** It stands as a block with recursive planning, and no line of this figure runs to it.

The story builds in this order: the project with its code and `_rusu/` holding the plan folders, the front door with the arriving agent, the Rusu engine with the line to recursive planning, `PROJECT.md` with its line, the conventions with their dotted way, `USER.md` with its line, the line to the plan folders, and the line to the code. At rest agent after agent takes the same way in.

In the wide composition the door stands left of `_rusu/`, the code runs as a band above the folder, and inside the folder the instructions stand left of the plan folders. In the tall composition the door stands above the folder and the code below it, and inside the folder the instructions stand above the plan folders.

## Steps

- [x] Write the page.
- [x] Build the figure of the page, with the user instructions.
- [ ] The user reviews the figure.

## Open threads

No open threads yet.
