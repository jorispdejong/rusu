# Intent

## What & why

A person who opens the docs to learn how Rusu works may never have thought about how an agent works in a repository. A page that explains one part of the system stands on its own. A reader who knows nothing finds no place to start.

The user maintains Rusu and designs its systems by seeing them drawn. The drawing that settles a system for the user is also the one that explains it to a person.

This plan holds For humans, the part of the docs that serves both. A system outside Rusu is designed in [ideas/](../ideas/README.md). [site/](../site/README.md) holds the site, and [docs-ui.md](../../../conventions/docs-ui.md) holds how a figure looks and moves.

## Approach

For humans is at `/for-humans`, from `apps/docs/content/80-for-humans/`. [navigation.md](../site/shell/navigation.md) holds how a reader moves between its pages, and [content-tree.md](../site/content-tree.md) holds their order.

A page of For humans is a visual page, as [visual-page.md](../site/visual-page.md) holds. Its figures are built from [figure-kit/](../site/figure-kit/README.md). They meet the bar of the website, as [MEMORY.md](../MEMORY.md) of the docs holds. They live in `src/visual/pages/for-humans/`, in a folder that follows the address of the page below `/for-humans`, such as `using-it/where-to-start/`. A figure is designed directly in its code in `apps/docs`, and never in Paper, not even as a first board.

A page is both the design of a system of Rusu and its explanation. The design the user settles on is the page a person reads. The designs are usually ahead, and the engine follows closely. Where a page and the engine differ, either one may be brought in line, or both may stay as they are.

### A tree of abstractions

The section explains Rusu by progressive disclosure. The pages form a tree, and each level of the tree goes one level deeper into Rusu.

- **A page shows one subject, in as many figures as that subject needs.** The first page shows the whole of Rusu in a project. A page below it shows one part of that figure, starting at the highest level of that part. Each figure of a page goes one step deeper into the page's own subject.
- **A page points to its children with a contents list,** which has one entry per child page. [in-depth.md](in-depth.md) holds how the list looks. A figure never goes into the subject of a page below its own.
- **Each page assumes only the pages before it in reading order and adds one level.** A thing is named only after the reader has seen why it is needed.
- **A term is introduced once, where it is first needed, and is used the same way after.**

### The two roles of an agent

The tree is cut by the two roles of an agent. The front door, `AGENTS.md`, tells every agent that it is both the user of `_rusu/` and its maintainer. So the section first names what a project holds. Then it shows an agent using it, and after that an agent maintaining it.

- **What a project holds** names the components. They are the engine with its manuals, hooks and commands, the plan folders, the project instructions with the conventions, and the user instructions. A page of a component is a still picture of what the component is, what it holds and who it is for.
- **Using it** shows what an agent reads. Its pages are flows across components the reader already knows.
- **Maintaining it** shows what an agent writes, and how it stays true.
- **A session** stands at the root of the section, as one run in which an agent does both.
- **The library** stands at the root, because it belongs to no one project.
- **Installation** stands at the root, and covers installing the `rusu` command on a machine.
- **Add to project** stands at the root, beside Installation, and covers how Rusu comes into a project. Upgrade stands under it.

Memory stands under Keeping the plans true, because it warns the agents that come after. Communication with the user stands directly under Maintaining it, because a question is the channel between an agent and the user outside the chat.

A tool outside a project is explained on the page of the instruction that needs it. Conventions explains a tool that a convention requires, and The user instructions explains a tool that one user has.

The tree has these pages, each under `/for-humans`. A folder of `content/80-for-humans/` carries the last part of the address of its page behind a number, such as `01-what-a-project-holds/`.

- `/`, the first page, held by [overview.md](overview.md).
- `/what-a-project-holds`, held by [what-a-project-holds/](what-a-project-holds/README.md).
  - `/engine`, with `/manuals`, `/hooks` and `/commands` below it, held by [engine/](what-a-project-holds/engine/README.md).
  - `/plan-folders`, with `/a-plan` below it, held by [plan-folders/](what-a-project-holds/plan-folders/README.md).
  - `/project-instructions`, with `/conventions` below it, held by [project-instructions/](what-a-project-holds/project-instructions/README.md).
  - `/user-instructions`, held by [user-instructions.md](what-a-project-holds/user-instructions.md).
- `/using-it`, held by [using-it/](using-it/README.md).
  - `/where-to-start`, held by [where-to-start.md](using-it/where-to-start.md).
  - `/where-to-work`, held by [where-to-work.md](using-it/where-to-work.md).
  - `/how-to-work`, held by [how-to-work.md](using-it/how-to-work.md).
- `/maintaining-it`, held by [maintaining-it/](maintaining-it/README.md).
  - `/keeping-the-plans-true`, with `/what-is-true-now`, `/memory` and `/drift` below it, held by [keeping-the-plans-true/](maintaining-it/keeping-the-plans-true/README.md).
  - `/keeping-the-instructions-true`, with `/how-to-write-instructions` below it, held by [keeping-the-instructions-true/](maintaining-it/keeping-the-instructions-true/README.md).
  - `/communication-with-the-user`, held by [communication-with-the-user.md](maintaining-it/communication-with-the-user.md).
  - `/sharing-the-project`, held by [sharing-the-project.md](maintaining-it/sharing-the-project.md).
- `/a-session`, held by [a-session.md](a-session.md).
- `/library`, held by [library.md](library.md).
- `/installation`, held by [installation.md](installation.md).
- `/add-to-project`, with `/new-project`, `/existing-project` and `/upgrade` below it, held by [add-to-project/](add-to-project/README.md).

A page that only leads to the pages below it, such as What a project holds, is held by the README of its plan folder. A page with figures of its own that also has pages below it is held by the `overview.md` of its plan folder.

Every page held by a plan file has its own list of figures in the folder of its address. The list is empty while the page has no figure. Each list is entered in `src/visual/registry.ts`, so such a page gains a figure without a change outside its own folder. A page held by a README has no list, because a README covers no code.

A page whose figures are not built yet is a skeleton page. It holds only its title and one or two sentences that say what it covers. It stands in the tree and in the contents list of its parent, so the tree can be built on.

### Every page

These hold for each page of the section.

- **The reader knows nothing about Rusu.** A figure starts from what the reader already knows, a project, and adds one thing at a time.
- **The figures of a page tell one story.** Each figure goes a step deeper than the one before it, and none stands alone. A figure draws only what its point needs.
- **Parts appear one at a time, or one group at a time.** A new idea enters through a concrete example that needs it.
- **The example is a real, nested project, and the same on every page.** [example.md](example.md) holds the project and the parts it is drawn with.
- **The agents keep their names from page to page.** The working agent is `a7f2`, a second agent at the same time is `3c9e`, and a later agent is `e41b`.
- **The plan folders stand inside the project,** in every figure that draws the project. They stand beside its code, as [project-picture.md](what-a-project-holds/plan-folders/project-picture.md) holds. A figure whose point needs only the plans leaves the project out.
- **The history is a rail of commits under the project.** It first appears on Drift, and the pages after it start from it.
- **The figures carry everything a page has to say.** A page is judged with its prose covered, and a point that only the prose makes is drawn into a figure.
- **No narrated sentence stands in or under a figure.** The prose of a page is short and adds to the figures. It is what an agent reads.
- **Every concept gets a box of its own.** A group is marked by a dotted outline, with a colour and a label that says whose it is.
- **A block is flat,** with no shadow and no bottom edge. Things that stack are drawn as building blocks, the base at the bottom.
- **What is empty is drawn empty,** never left out.
- **A thing that is added or changed pops,** so the reader sees what is new.
- **A figure is compact.** It never takes nearly the whole height of a large screen, and empty space is used before height is.
- **The names are fixed.** The words are "project", never "repository", and "plan folders". A label that sounds strange is dropped, because a box may stand without one.
- **Where the design of Rusu itself is not settled, the figure keeps it simple** and leaves its workings out.

# Plans

- [x] [overview.md](overview.md) -> the first page, which tells one story of a project growing from empty once Rusu is added, and lists the pages below it
- [x] [example.md](example.md) -> the example project and the parts it is drawn with, shared by the figures of the section
- [!] [what-a-project-holds/](what-a-project-holds/README.md) -> the components: the engine, the plan folders, the project instructions and the user instructions, awaiting the review of the user
- [!] [using-it/](using-it/README.md) -> what an agent reads: where to start, where to work and how to work, awaiting the review of the user
- [!] [maintaining-it/](maintaining-it/README.md) -> what an agent writes: keeping the plans and the instructions true, communication with the user, and sharing the project, awaiting the review of the user
- [x] [a-session.md](a-session.md) -> one agent using and maintaining the project in one run, told as one story beside a timeline
- [!] [library.md](library.md) -> the conventions a project can take, awaiting the review of the user
- [!] [installation.md](installation.md) -> the `rusu` command, installed once on a machine, awaiting the review of the user
- [!] [add-to-project/](add-to-project/README.md) -> what Rusu adds to a project, how it gets there, and how a newer version of the engine comes in, awaiting the review of the user
- [x] [in-depth.md](in-depth.md) -> the In depth section, which is all a person gets on a page that only leads to the pages below it

# Cursor

The built pages wait for the user's review. Each review is asked by an action in the requests of the user, which `headquarters requests --about rusu` lists, and the step in the plan of the page names its action. The user takes the setup of a new project first, in the action "Review the page New project on the docs". The review of [library.md](library.md) waits in "Review the figures of the pages Conventions and The library on the docs", and that of [installation.md](installation.md) in "Review the pages Installation, Add to project and Upgrade on the docs". The cursors of [what-a-project-holds/](what-a-project-holds/README.md), [using-it/](using-it/README.md), [maintaining-it/](maintaining-it/README.md) and [add-to-project/](add-to-project/README.md) lead to the others.

# Open threads

- Whether the drawings and sizes that several pages use move to one place is asked in `q-3d91`.
- Which colour strikes a line through is asked in `q-9039`. The rule for figures says ink, and some figures strike in coral.
- Which colour the outline of the plan folders has is asked in `q-917d`. The rule for figures gives cyan to what the project owns, and the figures draw this outline in dark mint.
