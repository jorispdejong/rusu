# Intent

## What & why

A person who opens the docs to learn how Rusu works may never have thought about how an agent works in a repository. The pages of [Inside Rusu](../inside/README.md) each explain one part of the system, so they read as standalone parts. A reader who knows nothing has no way in from the start. This plan holds How Rusu Works, the part of the docs that teaches that person from nothing.

How Rusu Works is also where the user, who maintains Rusu, brainstorms and draws the design of the whole system. The two are one place with two purposes, so the design the user settles on is the page a person reads. The user said "Whatever the result of my system design visualization is exactly how other developers will see it too." The site it stands in is held by [site/](../site/README.md), and how a figure looks and moves by [docs-ui.md](../../../conventions/docs-ui.md).

## Approach

How Rusu Works is a part of the docs at `/how-rusu-works`, from `apps/docs/content/80-how-rusu-works/`. The tree of pages shows it as its own labelled group above Inside Rusu, and previous and next stay inside it, as [content-tree.md](../site/content-tree.md) and [shell.md](../site/shell.md) hold.

A page of How Rusu Works is a visual page, as [visual-page.md](../inside/visual-page.md) holds. Its figures are built from [figure-kit.md](../inside/figure-kit.md) and are held to the bar of Inside Rusu. They live in `src/visual/pages/how-rusu-works/`, in a folder that follows the address of the page below `/how-rusu-works`, such as `plan-folders/session/`. Those of the first page stand at the top of that folder. A page is a design of Rusu. Generally the designs are ahead, and the engine follows immediately behind. Where a page and the engine say different things, either may be brought in line or neither, because the two "will not be far apart anyway", as the user said. The pages of Inside Rusu are the examples a page draws from.

The figures carry a page, and the text under them is short. The user said the section "is for humans", that "users don't read any text", and that "Text is for agents, and structure, visualizations, and other aesthetically pleasing things are for humans". So whatever a page means to teach a person is shown in a figure, and the prose of a page is the account an agent reads.

### A tree of abstractions

The section explains Rusu by progressive disclosure, to a reader who knows nothing about Rusu. The user wants it to work "quite similar to how the recursive planning system is essentially a tree of abstractions". So the pages form a tree, and each level of the tree goes one level deeper into Rusu.

- **A page shows one subject, in as many figures as that subject needs.** The first page shows the whole of Rusu in a project. A page below it shows one part of that figure, starting at the highest level of that part. Each figure of a page goes one step deeper into the page's own subject. The user said "progressive disclosure does not limit to one figure. It just means that the abstraction is progressively getting more detailed."
- **A page points to its children with a contents list,** like a table of contents, one entry per child page. A figure never goes into the subject of a page below its own. The user asked for "a list [...] like a table of contents where we merely point to the in-depth pages", in place of figures that zoom in on each part.
- **Each page assumes only the pages before it in reading order and adds one level.** A thing is named only after the reader has seen why it is needed.
- **A term is introduced once, where it is first needed, and is used the same way after.**

The tree has these pages.

- `/how-rusu-works`, the first page, held by [overview.md](overview.md).
  - `/how-rusu-works/plan-folders`, held by [plan-folders/](plan-folders/README.md), which shows recursive planning whole, with A plan, What is true now, Memory and questions, Plans bound to code, A session and Git below it.
  - `/how-rusu-works/instructions`, held by [instructions.md](instructions.md).
  - `/how-rusu-works/outside`, held by [outside.md](outside.md).
  - `/how-rusu-works/self-maintenance`, held by [self-maintenance.md](self-maintenance.md).

A page whose figures are not built yet is a skeleton page. It has its title and one or two sentences that say what it covers, and no figure. A skeleton page stands in the tree and in the contents list of its parent, so the tree can be built on.

### Every page

The user asked for every page to follow how they steered the first figure. These hold for each page of the section.

- **The reader knows nothing about Rusu.** A figure starts from what the reader already knows, a project, and adds one thing at a time.
- **A figure tells one story.** The figures of a page form one storyline, each a step deeper than the one before it. They are never a set of standalone figures that each explain a part.
- **Parts appear one at a time, or one group at a time.** A new idea enters through a concrete example that needs it. On the first page a design convention needs paper.design, and that is how the outside enters.
- **The example is a real, nested project, and the same on every page.** It is `website/` with sign-in and account, and `payments/` with refunds, under the same names. A figure takes it from the module shared by every figure of the section, as [overview.md](overview.md) holds. The user wants to show "that Rusu is not for small dummy projects, but for any kind of real world large highly nested projects".
- **No narrated sentence stands in or under a figure.** The prose of a page is short, and is there for an agent.
- **Every concept gets a box of its own.** A group is marked by a dotted outline, with a colour and a label that says whose it is.
- **A block is flat,** with no shadow and no bottom edge, as the user asked for "everything to be flat". Things that stack are drawn as building blocks, the base at the bottom.
- **What is empty is drawn empty,** never left out.
- **A thing that is added or changed pops,** so the reader sees what is new.
- **A figure is compact.** It never takes nearly the whole height of a large screen, and empty space is used before height is.
- **The names are the user's.** It is a "project", never a "repository", and "plan folders". A label that sounds strange is dropped, and a box may stand without one.
- **Where the design of Rusu itself is not settled, the figure keeps it simple** and does not walk through it.

### Built with the user

The user steers in small steps, after seeing each result. So a page is built and shown before the next one is shaped, and the tree grows where the user takes it.

# Plans

- [x] [overview.md](overview.md) -> the first page, which tells one story of a project growing from empty once Rusu is added, and lists the pages below it
- [~] [plan-folders/](plan-folders/README.md) -> the page Plan folders, which shows recursive planning whole, and its pages on the parts of recursive planning, a session and git
- [~] [instructions.md](instructions.md) -> the page on the instructions
- [~] [outside.md](outside.md) -> the page on the tools outside the project
- [~] [self-maintenance.md](self-maintenance.md) -> the page on self-maintenance

# Cursor

The pages of [plan-folders/](plan-folders/README.md) are built anew from their plans. What the figures of [instructions.md](instructions.md), [outside.md](outside.md) and [self-maintenance.md](self-maintenance.md) show is TBD.

# Open threads

No open threads yet.
