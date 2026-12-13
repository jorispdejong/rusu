# The first page

## What & why

A person who opens How Rusu Works knows nothing of Rusu yet. Before any part, they need the whole picture one level deep: what Rusu is in a project, how the project grows as agents work in it, and how it all stays true. The later pages go into detail on each part and each workflow this page shows. This plan holds the page at `/how-rusu-works`, from `content/80-how-rusu-works/index.md`. The manuals it explains are `engine/root/AGENTS.md`, `engine/docs/SELF_MAINTENANCE.md` and `engine/docs/plans/INSTRUCTIONS.md`. What lies deeper is held by the later pages of the storyline in the [README](README.md).

## Approach

The page goes one level deep and no further. It names every part of the structure and says what each is for, and explains none of them in depth. It names nothing inside a part that a later page explains, such as the cursor, the markers, coverage, the stamp or the hook.

The prose opens on the problem in one sentence: every agent starts a session knowing nothing about the project. The next sentence says what Rusu adds. Then the page tells one story, of a project that grows over time. The first figure tells the whole story. The figure takes the point of view of an empty project to which Rusu is added. The story runs in this order.

- **A new, empty project.** The figure opens on it, with an empty box for the project's own work. The box carries no label, because the user said to "remove the label "The project's own work" and simply keep that empty". The page calls it a project, never a repository, as the user asked.
- **Rusu is added.** `_rusu/` appears inside the project, with `AGENTS.md` below it on the left as the door. The folder holds two kinds of thing, named in plain words before their file names: the plans, which say what each part of the project is and why, and the instructions, which say how work is done here. The plan folders are shown from the start, inside a dotted line of their own labelled "plan folders", and what is empty is drawn empty.
- **The instructions are building blocks.** The user asked for the instructions to be drawn "more like building blocks", and for "everything to be flat", with no shadow under a block. The Rusu engine is the block at the bottom, and `PROJECT.md` stands on top of it. Each new instruction is a block added onto the stack at the step it appears. `design.md` is half as wide as the block it was first drawn as. A dotted line, with a color and a label of its own, marks which blocks are Rusu's, which are the project's and which are the user's.
- **Agents come in and the project grows.** An agent arrives with no context, is sent into `_rusu/`, reads what the project is and how to work in it, and does its work. Each part an agent adds lands in the box of the project's own work, so that it reads as the rest of the project and not as a small part of Rusu. The parts nest. The website is a group that holds sign-in and later an account page, and payments is a group that holds refunds. The plan tree nests the same way, with a plan for each part under the plan of its group. The user asked for this structure because sign-in, payments and refunds alone are "too simplistic for any real software project", and to show "that Rusu is not for small dummy projects, but for any kind of real world large highly nested projects". New conventions are added as blocks to the project instructions. The next agent reads what the last one left. Each part that is added or changed flashes in mint and pops at the step it is added, because the user wants it "clear that something was added or changed".
- **The outside comes in through an instruction.** `design.md` is added to the user instructions and requires paper.design, which brings the remote tools into the figure. linear.app can come in the same way through a convention. The engine still states the user instructions as TBD, so this departs from drawing open what the engine leaves open. The user chose it "because eventually it will live there", and does not want to "go through the whole system design as of yet".
- **Self-maintenance closes the story.** It has a box of its own, which holds the manual `SELF_MAINTENANCE.md` and the home of a subagent. While the last agent works on payments, a block of the instructions falls behind and is marked out of date. The subagent leaves its home, brings the block back to true, and the mark turns to a check. It goes home, reads the manual again, and does the same for other blocks in turn, again and again. The user said self-maintenance "doesn't convey much and it is mostly text", so it is shown at work and not told in notes. It keeps only the instructions, and never touches the plan folders, because the user said "Self-maintenance only pertains to everything aside from the plan folders within _rusu/".

At rest the story keeps living. Agents keep arriving through `AGENTS.md`, read the folder, work on payments and leave, while the subagent of self-maintenance walks its rounds. The figure hides its narrated line, as [docs-ui.md](../../../conventions/docs-ui.md) holds.

The figure is short enough to sit well within the height of a large screen. The user found it took up "almost the entirety of the height of my screen", with "a lot of empty space here and there", and asked for it to be structured differently. So the wide composition leaves little empty space. The project's own work runs as a band across the top of the project, with its groups side by side. Inside `_rusu/` the plan folders and the stack of blocks stand side by side, and the agents and `AGENTS.md` wait below the folder. The outside tools and self-maintenance stand in one column to the right of the project, the outside above.

The phone composition is short as well, and its lines to the outside never loop around the project. The outside stands as a band above the project, so each line runs straight up from its block. Inside the project `_rusu/` comes first, with the stack of blocks above the plan folders. `AGENTS.md` and then the project's own work follow below the folder, and self-maintenance stands below the project. On the phone the outside tools and the manual are drawn as chips instead of file cards.

Below the first figure the page shows four more parts of the same picture, each a figure under a heading of its own with a short account. Each figure takes one part out of the first figure, with the same names and the same blocks, plans and tools, so the page stays one story. Each part can later lead to a page of its own.

- **The instructions stack up.** The three layers of blocks, Rusu at the bottom, the project above it and the user on top, while an agent reads them from the bottom up.
- **The plans mirror the project.** The project's own work on one side and the plan folders on the other, nested the same way. An agent works on one part after another, and each time the part and its plan light up together.
- **Some instructions reach outside.** `design.md` leads to paper.design and `issues.md` to linear.app, and an agent reads each block and goes out to its tool.
- **Self-maintenance keeps the instructions true.** A subagent leaves the box of self-maintenance with its manual and brings one block after another back to true. The plan folders stand apart and are never touched.

These figures carry no step rail, and they hide their narrated line too.

The parts and their relations follow the first figure of `4f7601e^:_rusu/plans/_docs/index.html`, read with `git show`.

## Steps

- [~] Build the page and its figures.

## Open threads

- Before the page became one story, it also showed once, at the largest scale, that a plan is bound to the code it describes: a change to that code flags the plan, and an agent brings it back to true. The story does not place this. Whether it stays on the first page or waits for the page on plans bound to code is for the user to say.
