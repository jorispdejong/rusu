# Intent

## What & why

Rusu is written down as manuals for an agent. A person who wants to see how one part of Rusu works has to read a long manual, and the rules it states rarely show at work. This plan holds the pages of Inside Rusu, each teaching one part of Rusu through figures. How a page gets its figures is held by [visual-page.md](../visual-page.md), the parts a figure is built from by [figure-kit.md](../figure-kit.md), and how a figure looks and moves by the section Inside Rusu of [docs-ui.md](../../../../conventions/docs-ui.md).

## Approach

Each page is a Markdown file under `apps/docs/content/90-inside/`, with its figures in `apps/docs/src/visual/pages/<name>/`, listed there in `figures.ts`. Each child plan holds one page: its address, the manuals it explains, the idea of each figure and the faults still open on it. The pages stand side by side, and what they share is stated here.

### What a page says

- **A page is true to the engine as it stands, and to the plans of what it explains.** The engine is `engine/` at the root of the repository, with its installed copy in `_rusu/docs/`. Where a figure and the engine disagree, the engine wins and the figure is redrawn from the engine.
- **A thing the engine leaves open is drawn as open.** It is dashed and named, and it carries no detail the engine does not state. The user instructions are one such thing: `SELF_MAINTENANCE.md` states them as TBD, and `AGENTS.md` sends an agent only to `PROJECT.md` and to the manual of the plans.
- **The account under a heading says what its figure teaches,** in plain prose drawn from the engine.
- **One fact, one page.** A heading stands on one page of the section, and another page that needs the fact links there. "Where a fact lives" stands on the page of the project instructions. "The stamp comes last" stands on the page of a session.
- **One cast.** The working agent is `a7f2` and its subagent `5d10` on every page. Another agent takes another name only in a figure about a later or a second agent.

### The section is one work

- The first page maps the other pages of the section, with a link to each.
- Every page ends by leading on to the next.
- The page of the install inside Rusu has a title that differs from the main page Install, because both stand in the tree of pages.
- The way in from the first page of the docs is more than one text link. That first page is a main page, so the way in holds no figure, as [docs-ui.md](../../../../conventions/docs-ui.md) holds.

### The work on a page

A figure meets the section Inside Rusu and the Review list of [docs-ui.md](../../../../conventions/docs-ui.md), built from the parts of [figure-kit.md](../figure-kit.md). The faults that the reviews found on every page are prevented by the kit once a figure uses it: a part that names its steps is absent until they come, a moving thing and a name tag fade at the edge of the canvas, a file name is set in the kind `path`, and the narrated line waits for the agent. Its own faults are the open steps of its plan.

# Plans

- [x] [inside.md](inside.md) -> the first page, which shows the loop of sessions, what `_rusu/` holds and how an agent finds its way, and maps the section
- [x] [recursive-planning.md](recursive-planning.md) -> the plan tree, plans bound to code, drift, the timeless present and the cleanup run
- [x] [session.md](session.md) -> how a session enters, finds its plans, works and leaves the tree true
- [x] [git.md](git.md) -> what recursive planning needs from git, its hooks, and what each project decides
- [x] [project-instructions.md](project-instructions.md) -> what every session reads, what `PROJECT.md` holds and where a fact lives
- [x] [conventions.md](conventions.md) -> how a convention is found, written, kept and retired
- [x] [self-maintenance.md](self-maintenance.md) -> how the agents keep `_rusu/` true, from the self-maintenance manual as it stands
- [x] [how-to-write-instructions.md](how-to-write-instructions.md) -> a manual as a box, its reader, the home of a fact, who decides, the rule and staying true
- [x] [install.md](install.md) -> how Rusu reaches a project, is recorded, and is upgraded through a merge

# Cursor

No step of a page is open. The open threads below remain.

# Open threads

- The website has no way into Inside Rusu.
- Most figures of Inside Rusu still draw the whole route of their actor as a track, such as `inside/finding-the-way.tsx` and `session/enter-work-leave.tsx`, which [docs-ui.md](../../../../conventions/docs-ui.md) now forbids. The user asked for this for every figure going forward, and Inside Rusu stays as it is, so whether these figures change is for the user to say.
