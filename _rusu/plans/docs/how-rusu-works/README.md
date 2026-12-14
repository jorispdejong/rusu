# Intent

## What & why

A person who opens the docs to learn how Rusu works may never have thought about how an agent works in a repository. A page that explains one part of the system reads as a standalone part. A reader who knows nothing has no way in from the start. This plan holds How Rusu Works, the part of the docs that teaches that person from nothing.

How Rusu Works is also where the user, who maintains Rusu, brainstorms and draws the design of the whole system. The two are one place with two purposes, so the design the user settles on is the page a person reads. The user said "Whatever the result of my system design visualization is exactly how other developers will see it too." The site it stands in is held by [site/](../site/README.md), and how a figure looks and moves by [docs-ui.md](../../../conventions/docs-ui.md).

## Approach

How Rusu Works is a part of the docs at `/for-humans`, from `apps/docs/content/80-for-humans/`. The header leads to it as "For humans", the tree of pages shows its outline alone while one of its pages is open, and previous and next stay inside it, as [content-tree.md](../site/content-tree.md) and [shell.md](../site/shell.md) hold.

A page of How Rusu Works is a visual page, as [visual-page.md](../site/visual-page.md) holds. Its figures are built from [figure-kit.md](../site/figure-kit.md) and are held to the bar of the website, as [MEMORY.md](../MEMORY.md) of the docs holds. They live in `src/visual/pages/how-rusu-works/`, in a folder that follows the address of the page below `/for-humans`, such as `using-it/where-to-start/`. Those of the first page stand at the top of that folder. A figure is designed directly in its code in `apps/docs`, and never in Paper, not even as a first board. The user said "the system design UI should NOT go through paper, ever! It should always be done directly in docs/ because it's mainly system design, not UI design." A page is a design of Rusu. Generally the designs are ahead, and the engine follows immediately behind. Where a page and the engine say different things, either may be brought in line or neither, because the two "will not be far apart anyway", as the user said.

The figures carry a page, and the text under them is short. The user said the section "is for humans", that "users don't read any text", and that "Text is for agents, and structure, visualizations, and other aesthetically pleasing things are for humans". So whatever a page means to teach a person is shown in a figure, and the prose of a page is the account an agent reads.

### A tree of abstractions

The section explains Rusu by progressive disclosure, to a reader who knows nothing about Rusu. The user wants it to work "quite similar to how the recursive planning system is essentially a tree of abstractions". So the pages form a tree, and each level of the tree goes one level deeper into Rusu.

- **A page shows one subject, in as many figures as that subject needs.** The first page shows the whole of Rusu in a project. A page below it shows one part of that figure, starting at the highest level of that part. Each figure of a page goes one step deeper into the page's own subject. The user said "progressive disclosure does not limit to one figure. It just means that the abstraction is progressively getting more detailed."
- **A page points to its children with a contents list,** like a table of contents, one entry per child page. A figure never goes into the subject of a page below its own. The user asked for "a list [...] like a table of contents where we merely point to the in-depth pages", in place of figures that zoom in on each part.
- **Each page assumes only the pages before it in reading order and adds one level.** A thing is named only after the reader has seen why it is needed.
- **A term is introduced once, where it is first needed, and is used the same way after.**

### The two roles of an agent

The tree is cut by the two roles of an agent. The front door tells every agent that it is both the user of `_rusu/` and its maintainer. So the section first names what a project holds, then shows an agent using it, then shows an agent maintaining it. The user chose this cut over a cut by parts, by the life of a project and by what Rusu guarantees, and said of it "This looks a little bit better already."

- **What a project holds** names the components. The user said "we could add all the components so that means the engine (manuals, hooks, commands), the project instructions, the user instructions, the plan folders, and optionally conventions." A page of a component is a still picture: what the component is, what it holds and who it is for.
- **Using it** shows what an agent reads. Its pages are flows across components the reader already knows. The user named them "Where to start", "Where to work" and "How to work". The user said a flow such as "the flow of instructions going through the front door, the engine, and the project and user instructions" was hard to fit under any one component.
- **Maintaining it** shows what an agent writes, and how it stays true.
- **A session** stands at the root of the section, as one run in which an agent does both. The user said the page "should be a root page".
- **The library** stands at the root. The user said "the library should get its own main page", and "it's definitely something that lives outside of all the other pages". How it is structured is not settled.
- **Installation** stands at the root. The user said "installing and upgrading Rusu should get its own page", and named it Installation.

Memory and Questions are two pages. The user said "the memory is just to write down landmines of things for the subsequent agents to avoid", and that questions are "the boundary between the agent and the user outside the chat", "a way for the agents to continue their work without being blocked by anything", "an asynchronous channel". So Memory stands under Keeping the plans true, and Questions stands directly under Maintaining it.

The tools outside a project have no page of their own. A tool that a convention requires is told on Conventions, and a tool that one user has on The user instructions.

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
  - `/questions`, held by [questions.md](maintaining-it/questions.md).
  - `/sharing-the-project`, held by [sharing-the-project.md](maintaining-it/sharing-the-project.md).
- `/a-session`, held by [a-session.md](a-session.md).
- `/library`, held by [library.md](library.md).
- `/installation`, held by [installation.md](installation.md).

A page that only leads to the pages below it, such as What a project holds, is held by the README of its plan folder. A page with figures of its own that also has pages below it is held by the `overview.md` of its plan folder.

Every page held by a plan file has a list of figures of its own in the folder of its address, empty while the page has none, and each list is entered in `src/visual/registry.ts`. So such a page gains a figure without a change outside its own folder. A page held by a README only leads to the pages below it, and has no list, because a README covers no code.

A page whose figures are not built yet is a skeleton page. It has its title and one or two sentences that say what it covers, and no figure. A skeleton page stands in the tree and in the contents list of its parent, so the tree can be built on.

### Every page

The user asked for every page to follow how they steered the first figure. These hold for each page of the section.

- **The reader knows nothing about Rusu.** A figure starts from what the reader already knows, a project, and adds one thing at a time.
- **A figure tells one story.** The figures of a page form one storyline, each a step deeper than the one before it. They are never a set of standalone figures that each explain a part.
- **Parts appear one at a time, or one group at a time.** A new idea enters through a concrete example that needs it. On the first page a design convention needs paper.design, and that is how the outside enters.
- **The example is a real, nested project, and the same on every page.** It is `website/` with sign-in and account, and `payments/` with refunds, under the same names. A figure takes it from the module shared by every figure of the section, as [overview.md](overview.md) holds. The user wants to show "that Rusu is not for small dummy projects, but for any kind of real world large highly nested projects".
- **The agents keep their names from page to page.** The working agent is `a7f2`, a second agent at the same time is `3c9e`, and a later agent is `e41b`.
- **The history is a rail of commits under the project.** It first appears on Drift, and the pages after it start from it.
- **The figures carry everything a page has to say.** The user said "for-humans/ in docs is for humans and humans don't read prose. Humans look at visualizations". The user also said "The prose is for additional information, not part of the information to convey. Everything important needs to be conveyed in the visualization". So a page is judged with its prose covered, and a point that only the prose makes is drawn into a figure.
- **No narrated sentence stands in or under a figure.** The prose of a page is short. It adds to the figures, and is what an agent reads.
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
- [~] [what-a-project-holds/](what-a-project-holds/README.md) -> the components: the engine, the plan folders, the project instructions and the user instructions
- [~] [using-it/](using-it/README.md) -> what an agent reads: where to start, where to work and how to work
- [~] [maintaining-it/](maintaining-it/README.md) -> what an agent writes: keeping the plans and the instructions true, questions, and sharing the project
- [x] [a-session.md](a-session.md) -> one agent using and maintaining the project in one run, told as one story beside a timeline
- [~] [library.md](library.md) -> the conventions a project can take
- [~] [installation.md](installation.md) -> how Rusu comes into a project, and how a newer version of the engine does
- [ ] [in-depth.md](in-depth.md) -> the design of the In depth section, which is all a person gets on a page that only leads to the pages below it

# Cursor

Every page has its figures, and no skeleton page is left. The figures of the pages built in the new tree wait for the user's review, each listed by the cursor of its folder, with [library.md](library.md) and [installation.md](installation.md) at the root. The page [library.md](library.md) is a first proposal whose structure the user has not settled. The design of the In depth section, in [in-depth.md](in-depth.md), waits until the user takes it up.

# Open threads

- The user said "the plan folders live inside the project". The figures of A plan, of the pages under Keeping the plans true, of Questions and of Sharing the project draw them as a box beside the project, outside it.
- These points stand only in the prose of their page, judged by the text a figure draws and not by its motion. Each is drawn into a figure, or judged to be an addition that the prose may keep.
    - The engine: two more hooks run at a commit. A project may rewrite its copy of the engine, and a new version keeps the rewrite.
    - The hooks: why `AGENTS.md` is copied over `CLAUDE.md`. The hooks are stated once per agent tool. A git hook is not committed, so every clone installs it. The hook before a commit stops it when another agent changed what was staged. The hook after a commit never holds the commit up.
    - The commands: a file a command writes is never edited by hand.
    - A plan: what each marker means. A reader from the root goes down only into what is open. The names of the states of a plan, and that the code can be written again from a finished plan.
    - Conventions: the project owns the text of a convention it took. A convention whose kind of work has left is removed, on a yes.
    - The user instructions: where a project instruction and a user instruction disagree, the user instruction holds.
    - What is true now: the reason behind each rule of writing.
    - Drift: editing a plan never causes drift. A flagged plan that was still right keeps its text and is stamped again.
    - Keeping the instructions true: self-maintenance covers everything in `_rusu/` except the plan folders. A file that nothing points to is never read. Two of the three moments that start self-maintenance. The subagent judges whether a change is worth making, makes the small change in doubt, and decides alone where a rule lives.
    - How to write instructions: the boundary names a kind of decision, never a list of cases. The check of a fact is a search.
    - Questions: a question recommends no direction.
    - Sharing the project: a plain commit carries whatever else is staged. An earlier version is read from the history, never written back.
    - A session: the plans of a request are found by a search of coverage and of the text of the plans. Why new work never starts on a stale plan. Why the order of leaving is fixed.
    - The library: the prompts the library keeps. The index names the templates a template adds to. A project keeps no record of a template it took.
    - Installation: `rusu init` refuses a project that has a record, and completes an install that stopped halfway. A session that ends mid-merge leaves the workspace for the next agent. The agent reads both diffs whole before its first edit, and an edit that holds beside the new version is merged without asking.