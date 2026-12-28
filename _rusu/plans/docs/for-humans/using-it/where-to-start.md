# Where to start

## What & why

An agent arrives knowing nothing and has to learn where to begin. The pages of [What a project holds](../what-a-project-holds/README.md) show the instructions and the plan folders, each on its own. A reader does not yet see how an agent moves through them. This plan holds the page at `/for-humans/using-it/where-to-start`, from `content/80-for-humans/02-using-it/01-where-to-start.md`. The manual it explains is `engine/root/AGENTS.md`. The kinds of instructions are held by [user-instructions.md](../what-a-project-holds/user-instructions.md). What holds for every page of the section is in its [README](../README.md).

## Approach

The page has one message. The user put it as "Everything an agent reads in the project goes through those instructions." The instructions have these parts.

- **The front door** is `AGENTS.md`.
- **The Rusu engine** is recursive planning and self-maintenance.
- **The project-specific part** is `PROJECT.md` and the conventions.
- **The user-specific part** is `USER.md`.

The page has one figure, under the heading Everything goes through the instructions. Its figures live in `src/visual/pages/for-humans/using-it/where-to-start/`.

### Everything goes through the instructions

The figure shows the way an agent takes through the instructions to the code.

- **The project and `_rusu/` are split.** `_rusu/` is drawn as a folder inside the project. The front door and the project's own code stand in the project, outside the folder. The other instructions and the plan folders stand inside it. The user asked for this split with "AGENTS.md is outside _rusu, but the instructions are inside."
- **The agent starts at the front door.** It reads `AGENTS.md` before anything else.
- **The door leads to three things.** A line runs from the door to recursive planning, one to `PROJECT.md` and one to `USER.md`. `USER.md` stands in an outline of its own, above the outline of the project instructions. No line runs on from it.
- **The code is reached through the plan folders only.** A line runs from recursive planning to the plan folders, and one from the plan folders to the code. The [MEMORY.md](../MEMORY.md) of the section holds why no other line reaches the code.
- **`PROJECT.md` tells what the project is, and can lead on to a convention.** The way to the conventions is dotted, because an agent takes it only when a convention applies.
- **The engine holds self-maintenance too.** It stands as a block with recursive planning, and no line runs to it.

The story builds in these steps.

1. The project appears with its code, and with `_rusu/` holding the plan folders.
2. The front door appears, and the agent arrives at it.
3. The Rusu engine appears, with the line to recursive planning.
4. `PROJECT.md` appears with its line.
5. The conventions appear with their dotted way.
6. `USER.md` appears with its line.
7. The line to the plan folders appears.
8. The line to the code appears.

The agent walks to each thing as its line appears, and reads it. It stays at `PROJECT.md` while the conventions appear, and enters none of them. When it reaches the code, refunds flashes. At rest agent after agent takes the same way in.

In the wide composition the door stands left of `_rusu/`, and the code runs as a band above the folder. Inside the folder the instructions stand left of the plan folders. In the tall composition the door stands above the folder and the code below it. Inside the folder the instructions stand above the plan folders.

## Steps

- [x] Write the page.
- [x] Build the figure of the page, with the user instructions.
- [!] The user reviews the figure. Awaiting the action "Review the figures on how an agent finds its instructions on the docs", `0a8e67f0-742f-42a5-a78a-7f343d099c21`.

## Open threads

- q-07a1 asks whether the figure also shows the communication manual. `AGENTS.md` sends every agent there too.
