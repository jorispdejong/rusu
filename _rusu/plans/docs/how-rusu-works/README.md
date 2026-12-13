# Intent

## What & why

A person who opens the docs to learn how Rusu works may never have thought about how an agent works in a repository. The pages of [Inside Rusu](../inside/README.md) each explain one part of the system, so they read as standalone parts. A reader who knows nothing has no way in from the start. This plan holds How Rusu Works, the part of the docs that teaches that person from nothing. The site it stands in is held by [site/](../site/README.md), and how a figure looks and moves by [docs-ui.md](../../../conventions/docs-ui.md).

## Approach

How Rusu Works is a part of the docs at `/how-rusu-works`, from `apps/docs/content/80-how-rusu-works/`. The tree of pages shows it as its own labelled group above Inside Rusu, and previous and next stay inside it, as [content-tree.md](../site/content-tree.md) and [shell.md](../site/shell.md) hold.

A page of How Rusu Works is a visual page, as [visual-page.md](../inside/visual-page.md) holds. Its figures are built from [figure-kit.md](../inside/figure-kit.md) and are held to the bar of Inside Rusu. A page is true to the engine and draws open what the engine leaves open, as What a page says of [the pages of Inside Rusu](../inside/pages/README.md) holds. The pages of Inside Rusu are the examples a page draws from.

The figures carry a page, and the text under them is short. The user said the section "is for humans", that "users don't read any text", and that "Text is for agents, and structure, visualizations, and other aesthetically pleasing things are for humans". So whatever a page means to teach a person is shown in a figure, and the prose of a page is the account an agent reads.

### The storyline

The section explains Rusu by progressive disclosure, as if teaching a student. The user asked for both.

- **The first page gives the high-level overview.** It tells one story of a project, from the moment Rusu is added to an empty one, as it grows under agents and stays true. The later pages go into detail on each part and each workflow it shows.
- **Each page assumes only the pages before it and adds one layer.** A thing is named only after the reader has seen why it is needed.
- **A term is introduced once, where it is first needed, and is used the same way after.**

The arc of the section runs in this order.

1. How Rusu works, the first page, held by [overview.md](overview.md).
2. A plan up close, then plans inside plans: the tree, the markers and the cursor.
3. Plans bound to code: coverage, the stamp, drift and reconciling.
4. One session from start to finish, the pages before it in motion.
5. The rules of a project: `PROJECT.md`, the conventions, and what is the engine's and what is the project's.
6. Keeping the folder true: maintenance handed to a subagent, and how an instruction is written so it stays true.
7. Working with git and with others.
8. Getting Rusu and keeping it current.

### One page at a time

The section is built one page at a time, and the user steers the storyline after each page. A page that is not built is not listed or promised on a page that is. So a built page leads on only to a built page.

# Plans

- [~] [overview.md](overview.md) -> the first page, which tells one story of a project growing from empty once Rusu is added, and how it stays true

# Cursor

[overview.md](overview.md) is being built. The next page waits for the user to steer after the first.

# Open threads

No open threads yet.
