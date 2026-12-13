# The first page

## What & why

A person who opens How Rusu Works knows nothing of Rusu yet. Before any part, they need the whole picture one level deep: what Rusu is in a project, how the project grows as agents work in it, and how it all stays true. The later pages go into detail on each part and each workflow this page shows. This plan holds the page at `/how-rusu-works`, from `content/80-how-rusu-works/index.md`. The manuals it explains are `engine/root/AGENTS.md`, `engine/docs/SELF_MAINTENANCE.md` and `engine/docs/plans/INSTRUCTIONS.md`. What lies deeper is held by the later pages of the storyline in the [README](README.md).

## Approach

The page goes one level deep and no further. It names every part of the structure and says what each is for, and explains none of them in depth. It names nothing inside a part that a later page explains, such as the cursor, the markers, coverage, the stamp or the hook.

The prose opens on the problem in two sentences: agents do most of the work, and every agent starts a session knowing nothing. Then the page tells one story, of a project that grows over time, and not a row of separate figures. The figure takes the point of view of an empty project to which Rusu is added. The story runs in this order.

- **A new, empty project.** The figure opens on it. The page calls it a project, never a repository, as the user asked.
- **Rusu is added.** `_rusu/` appears inside the project, with `AGENTS.md` below it on the left as the door. The folder holds two kinds of thing, named in plain words before their file names: the plans, which say what each part of the project is and why, and the instructions, which say how work is done here. The plan folders are shown from the start, inside a dotted line of their own labelled "plan folders", and what is empty is drawn empty.
- **The instructions are building blocks.** The user asked for the instructions to be drawn "more like building blocks", and for "everything to be flat", with no shadow under a block. The Rusu engine is the block at the bottom, and `PROJECT.md` stands on top of it. Each new instruction is a block added onto the stack at the step it appears. `design.md` is half as wide as the block it was first drawn as. A dotted line, with a color and a label of its own, marks which blocks are Rusu's, which are the project's and which are the user's.
- **Agents come in and the project grows.** An agent arrives with no context, is sent into `_rusu/`, reads what the project is and how to work in it, and does its work. Each part an agent adds to the project gets a card of its own, inside a box labelled "the project's own work", so that the cards read as the rest of the project and not as small parts of Rusu. The user rejected the label "The rest of the project". With each part the plan folders grow, and new conventions are added as blocks to the project instructions. The next agent reads what the last one left. Each part that is added or changed flashes in mint and pops at the step it is added, because the user wants it "clear that something was added or changed".
- **The outside comes in through an instruction.** `design.md` is added to the user instructions and requires paper.design, which brings the remote tools into the figure. linear.app can come in the same way through a convention. The engine still states the user instructions as TBD, so this departs from drawing open what the engine leaves open. The user chose it "because eventually it will live there", and does not want to "go through the whole system design as of yet".
- **Self-maintenance closes the story.** It gets a clear box of its own, as the way all of this stays true while the project grows. Nobody but the agents keeps the folder.

The figure is short enough to sit well within the height of a large screen. The user found it took up "almost the entirety of the height of my screen", with "a lot of empty space here and there", and asked for it to be structured differently. So the wide composition leaves little empty space. The project's own work runs as a band across the top of the project. Inside `_rusu/` the plan folders and the stack of blocks stand side by side, and the agents and `AGENTS.md` wait below the folder. The outside tools and self-maintenance stand in one column to the right of the project, the outside above.

The parts and their relations follow the first figure of `4f7601e^:_rusu/plans/_docs/index.html`, read with `git show`.

## Steps

- [~] Build the page and its figures.

## Open threads

- Before the page became one story, it also showed once, at the largest scale, that a plan is bound to the code it describes: a change to that code flags the plan, and an agent brings it back to true. The story does not place this. Whether it stays on the first page or waits for the page on plans bound to code is for the user to say.
