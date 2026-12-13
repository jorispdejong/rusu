# The first page

## What & why

A person who opens How Rusu Works knows nothing of Rusu yet. Before any part, they need the whole picture one level deep: what Rusu is in a project, how the project grows as agents work in it, and how it all stays true. The later pages go into detail on each part and each workflow this page shows. This plan holds the page at `/how-rusu-works`, from `content/80-how-rusu-works/index.md`. The manuals it explains are `engine/root/AGENTS.md`, `engine/docs/SELF_MAINTENANCE.md` and `engine/docs/plans/INSTRUCTIONS.md`. What lies deeper is held by the later pages of the storyline in the [README](README.md).

## Approach

The page goes one level deep and no further. It names every part of the structure and says what each is for, and explains none of them in depth. It names nothing inside a part that a later page explains, such as the cursor, the markers, coverage, the stamp or the hook.

The prose opens on the problem in two sentences: agents do most of the work, and every agent starts a session knowing nothing. Then the page tells one story, of a project that grows over time, and not a row of separate figures. The figure takes the point of view of an empty project to which Rusu is added. The story runs in this order.

- **A new, empty project.** The figure opens on it. The page calls it a project, never a repository, as the user asked.
- **Rusu is added.** `_rusu/` appears inside the project, with `AGENTS.md` as the door. The engine, the project instructions, the user instructions and the plan folders are all shown from the start. What is empty is drawn empty. The user instructions stay drawn open, because the engine states them as TBD. The folder holds two kinds of thing, named in plain words before their file names: the plans, which say what each part of the project is and why, and the instructions, which say how work is done here.
- **Agents come in and the project grows.** An agent arrives with no context, is sent into `_rusu/`, reads what the project is and how to work in it, and does its work. Each part an agent adds to the project gets a card of its own. With each part the plan folders grow, and new conventions appear in the project instructions. The next agent reads what the last one left. Each part that is added or changed flashes in mint and pops at the step it is added, because the user wants it "clear that something was added or changed".
- **The outside comes in through a convention.** A design convention requires paper.design, which brings the remote tools into the figure. linear.app can come in the same way.
- **Self-maintenance closes the story.** It gets a clear box of its own, as the way all of this stays true while the project grows. Nobody but the agents keeps the folder.

The parts and their relations follow the first figure of `4f7601e^:_rusu/plans/_docs/index.html`, read with `git show`.

## Steps

- [~] Build the page and its figures.

## Open threads

- Before the page became one story, it also showed once, at the largest scale, that a plan is bound to the code it describes: a change to that code flags the plan, and an agent brings it back to true. The story does not place this. Whether it stays on the first page or waits for the page on plans bound to code is for the user to say.
