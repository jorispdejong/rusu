# Recursive planning

This is your operating manual for the recursive planning system under `_rusu/plans/`. It carries every rule of the system. A linked manual adds the procedure, the format and the edge cases of one topic. Open it when its topic is the work in front of you.

## What a plan is

Work is organized into **plans**, arranged as a tree. Each plan is a **concern**, which is one thing being built or solved. A plan decomposes into smaller child plans, which decompose further, down to the ones that hold the actual work.

A plan takes one of these forms.

- A **plan folder** is a directory whose entry point is its `README.md`. It is the form for a concern that decomposes into children.
- A **plan `.md` file**, such as `storage.md`, is a single file that is its own entry point. It is the form for a small sub-area that needs no further decomposition.

A plan folder holds these things.

- **`README.md`** is the folder's entry point.
- **`MEMORY.md`** holds what must be remembered.
- **`coverage.json`** is the bridge between the code and the plan `.md` files. It exists only where a plan describes code.
- **Child plans**, each a plan folder or a plan `.md` file.
- **`_docs/`** holds supporting material for this one plan. It is optional. The underscore marks it as a folder that is not a plan.

```
_rusu/plans/
  README.md
  MEMORY.md
  files/                  plan folder
    README.md
    MEMORY.md
    readonly/             plan folder
      README.md
      MEMORY.md
      ingest.md           plan .md file that describes code
      coverage.json       sits beside ingest.md
```

`_rusu/plans/` is itself the root plan. Its `README.md` is the entry point of the whole tree.

A plan `.md` file either describes code, or it is the work itself, such as research, a design or something done in the world. Both kinds live side by side in the tree. A plan with a `coverage.json` entry describes code and follows [CODE_BINDING.md](CODE_BINDING.md). A plan that is the work itself has no entry, and [its own section](#a-plan-that-is-the-work-itself) holds what differs for it.

A well-structured plan folder forces a concern to be split into its parts, which makes it modular. That forces the code to be modular too. So the plan tree and the code tree mirror each other, and deviating from this is the exception. The opposite is also true. An ill-structured plan folder leads to ill-structured code.

## Timeless present

The plan folders are the source of truth for every agent in the project. One rule underpins them and is followed always. **A plan is written in the timeless present, stating what it is, never what happened to it.**

Text that breaks this rule is always rewritten, whatever the cost. These are the common narration mistakes.

- **Process history.** A reader needs the current state, not the path taken to it. Narration of the work, sequences of events and dates stay out: "verified in the last session", "after a hand-run teardown", "the shape this replaced", "reverted, so no backfill was needed", "rewritten rather than migrated".
    - This applies to steps too. `[x] Delete column Y from the schema` is wrong and is removed from the steps. When column Y is deleted, its whole existence is wiped from the plan folders, everywhere. If the deletion must be remembered, which is rare, it goes into `MEMORY.md`.
    - Write no dates in a plan at all. They are stale the moment the next change lands, and nothing in the system reads them.
- **Status.** The status marker is the status field, and it is the only one. A plan folder is not a changelog and not an audit trail. Text such as "implemented last week", "deployed and verified live", "all behaviours passing" or "applied by hand, then types regenerated" is deleted, and the marker speaks.
- **Absence.** Describing the absence of something breaks the rule of stating a plan for what it is. "Here we do not see a boat, we see a car" shows how useless a statement of absence is. The same holds for normal-looking phrases such as "there is no consumer for this feature yet" and "no migration files exist for this".
- **File listing.** A reader of a plan folder sees the surrounding files, so a plan never carries a list of the files it covers.
    - A plan may name a file when the file is part of a behavioral fact. "The `FolderTreeRow` type lives in one shared file so a shape change flags every consumer through coverage" states a contract. The test is behavior against inventory. A fact a reimplementer must honor stays. A bare "this plan covers `a.ts` and `b.ts`" does not.

Every agent works in the same system, so each agent leaves it cleaner than it found it. A discrepancy is picked up or raised immediately, inside and outside the concern being worked. Small and consistent improvements yield far more quality over time than one big improvement. If you see trash on the street, you pick it up, and you do so without hesitating because you are confident that others pick it up too.

## Writing style

Write the way Feynman explains: clearly, plainly and to the point.

- **One fact per sentence, ten to fifteen words on average.** Avoid a colon introducing an explanation, a semicolon holding two statements together, a dash carrying a second clause, and an "and" that is really a new thought.
- **Plain words.** Explaining something in plain words forces the writer to think it through. If it can be explained plainly, it deserves its place. If not, it is reconsidered. A term naming a real thing, such as a table name or a status value, stays as it is.
- **Every prohibition is the shadow of a property, so write the property.**
- **State the fact, then what follows.** No question posed before its answer, no announcing that a point is coming, no restating a conclusion.
- **Emphasis is rare.** A list item may open with a bold label. Inside running text the default is no emphasis at all. There it is reserved for a statement whose inversion would be a serious error.
- **A list stands without its count.** "The plan contains these items" stays true when an item is added. "The plan contains four items" does not.
- **Text is plain characters.** It holds no emojis and no glyphs.
- **A paragraph or a list item is one unbroken line.** Prose is never hard-wrapped.

## The `README.md`

The README is orientation. It tells the reader what the plan folder solves and why. It may also give the steps involved and what is next or undecided. A reader travels through the plan folders by reading only the README files.

A README has these sections, and keeps them as the plan evolves: Intent, Plans, Cursor and Open threads. Supporting docs is an optional further section. The empty file is in [files/TEMPLATES.md](files/TEMPLATES.md).

### Intent

Intent holds the subsections **What & why** and **Approach**.

**What & why** tells the reader why the plan folder exists and why the reader should care. It states the facts directly: "The problem is X", never "We need Y to avoid X". It never holds a solution. It defines the problem and nothing else.

> A writer sometimes writes this section as a defense, such as "We need X to ensure that Y doesn't happen". A well-defined problem needs only arguments for its existence, not arguments against its non-existence.

**Approach** is the solution. It gives the inputs, the outputs and the key mechanisms. It starts as `TBD` on a fresh plan and fills in as the solution emerges. A `TBD` approach means the plan is scoped and not yet solved, so the next move is research or design and not building. The approach is often a proposal before it is verified, and it changes over time. A well-researched half-solution is always better than a poorly researched full solution.

### Plans

Plans is the list of the plan's children. Every item maps to a child plan `.md` file or child plan folder. A step with no child does not exist. The format is this.

```md
- <status-marker> <child-ref> -> <one-sentence-description>
```

For example:

```md
- [x] [schema.md](schema.md) -> the project, folder and file-link tables with their views
```

The status markers are these.

```
[ ] not started
[~] in progress
[x] done
[!] blocked, with a one-line note on what blocks it. When a question to the user blocks it, the note names the question, as "awaiting answer to q-7f3a"
[+] future improvement. An optional extra outside the planned scope. A plan whose only open items are [+] is done
```

### Cursor

The cursor is a short, hand-written note of what is next in that plan. The markers already give the status of the children, so the cursor is a navigation pointer and not a status message. It matters most when several children are open or in progress, or when a question waits for the user.

The details live inside the children. The cursor points at what is next and does not describe it. It names only steps that are not started, in progress or blocked.

### Open threads

Open threads are notes-to-self for the agents. They are the unknowns that shape the work, such as a thing to research, a decision the work itself settles, or something a later step reveals. "Backoff tolerance unknown; test before step 3" is one.

An open thread never blocks. The plan keeps moving while it sits there, and doing the work closes it. An item lives here only while open. Once resolved it leaves, and its reasoning moves to `MEMORY.md` only when it clears the memory bar. A thread that cannot be settled without the user becomes a question to the user.

### Supporting docs

This section is optional and usually absent. It holds pointers into the plan's `_docs/` folder, which is freeform material that supports this one plan, such as a source it reasons from or the research behind its Approach. Each pointer is a trigger and a link, such as "Before changing the retry timing, read [provider-limits.md](_docs/provider-limits.md)". The reader then opens only what is relevant.

A `_docs/` folder serves the plan it sits in and no other. It is not a child plan. It never appears in the Plans list and it is never covered as code.

## The plan `.md` file

A plan `.md` file is looser than a README, because it is the working surface of whoever implements it. It keeps a light frame of What & why, Approach, Steps and Open threads. The empty file is in [files/TEMPLATES.md](files/TEMPLATES.md).

What & why and Approach follow the same rules as in a README. What & why also says where the concern ends, by naming the plan that holds what lies beyond it. Steps lists the work of the plan, each step with a status marker.

The file may be messy mid-implementation. Towards finalization it takes a cleaner shape.

Whether a concern is one plan `.md` file, several, or a plan folder is a gray area.

- A plan folder is a single concern that decomposes into steps, all working towards one shared goal. Its concern is an idea more than a piece of code.
- A plan `.md` file is a single concern whose implementation is a modular piece of work. It reads as a standalone piece.

These guidelines follow.

- If the code splits into modular pieces, the plan splits into several plan `.md` files. When in doubt, split the concern. A small, highly focused plan `.md` file is fine.
- One large plan `.md` file is a candidate for splitting or for promotion to a plan folder.
- Several interconnected plan `.md` files are a candidate for merging into one file or for a shared plan folder.

## The `MEMORY.md`

`MEMORY.md` is a short list of landmines for the agents that come after. It is not a changelog, not an audit trail, and not a record of every decision.

**The bar is consequence, not interest.** Before writing an entry, ask what the next agent gets wrong without it. If the answer is "nothing", there is no entry. True, non-obvious and hard-won is not enough.

An entry earns its place when an agent who does not know it would do one of these.

- Re-introduce a behavior that was deliberately removed.
- "Fix" something that is that way on purpose.
- Retry an approach already ruled out.
- Violate a constraint that is invisible in the code.

Every entry names a specific wrong action and stops it. Every entry states the current design, for a reader who sees only today's code: "it is like this because X", never "it used to be Y".

The entry format, what never belongs in the file, and a worked example are in [files/MEMORY.md](files/MEMORY.md). Read it before writing an entry.

## Asking the user

An agent at a crossroad either decides or asks. The agent decides by default. A decision whose right outcome the work itself cannot show is the user's, and it goes to the user as a question. Reshaping a tree whose right shape is not obvious is such a decision. So are placing an ambiguous request, choosing between solution directions that truly diverge, and reconciling drift whose correct side is unclear. A large concern has such decisions the moment it is framed.

A question reaches the user in the chat, or it waits for them behind the `rusu questions` commands. Which of the two it takes follows from whether the user is there. What the question is about does not decide it.

- **The user is there unless the prompt of the session says they are away.** An agent cannot sense whether the user is there, so the prompt declares it. A prompt for unattended work, such as the one that starts a cleanup run, says the user is away.
- **A subagent is never with the user.** It reports its question to the agent that started it, and that agent puts it to the user.
- **Each case has its own manual.** Before you put a question to the user, read [questions/USER_THERE.md](questions/USER_THERE.md) when the user is there, and [questions/USER_AWAY.md](questions/USER_AWAY.md) when the user is away. Read only the manual of your case.
- **"Confirm", "ask" and "raise" have one meaning in every manual.** Each puts the question to the user the way the case of the session says.

These rules hold in both cases.

- **Ease is not permission to answer a question.** A crossroad stays the user's when one of its directions looks cheap to build, locally compatible or easy to undo. Taking that direction to keep the work moving silently answers a question that was the user's.
- **A question stays neutral.** It states the crossroad and its plausible directions, and stops. It picks none of them and recommends none, because a recommendation is solutioning nobody asked for.
- **A question has one shape.** The problem states the situation in plain words, for a reader who lacks the context of the concern. One sentence asks the question. The options are the plausible directions, each with a label and a description. A question has no option, or two or more.
- **A question that no plan can hold stands alone.** It is about a request that has no place in the tree yet, about how to work in the project, or about one user. No plan gives its reader the context, so its problem also says what each answer leads to.
- **A question about one user stays out of git.** The questions of a project are committed for every user, so a question about one user is kept apart from them.
- **An unanswered question blocks the work that hangs on it.** That work is not started, the decision is not improvised, and no other part of the same step is taken up as a way around it. The report says that the plan hinges on the answer.
- **A plan is resumed from its questions.** On entering a plan, list the questions that point at it with `rusu questions list --under <path>`, and read one in full with `rusu questions show <id>`. Act on each answered one. Move what it settled into the Approach, and its reasoning into `MEMORY.md` only when it clears the memory bar. Then resolve it with `rusu questions resolve <id>`. Resolving removes the question with its answer, so the plan holds the answer first. When nothing else blocks the step, flip `[!]` to `[~]` and propagate.
- **A question without a path is met at the start of a session.** No plan leads to it, so no agent meets it by entering a plan. Run `rusu questions list --no-path` at the start of every session. When it lists a question and the user is there, name each one to the user and ask whether to pick them up now. On a yes, act on each answered one and resolve it, and put each open one to the user. On a no, and while the user is away, they stay as they are.
- **The commands never commit.** Commit `_rusu/questions.json` by its path, with the plan whose question you raised or resolved.

## Open threads, memory and questions

- **Open threads** are temporary notes an agent keeps for later. Doing the work resolves them.
- **`MEMORY.md`** holds lasting notes other agents must know. These are the landmines.
- **Questions** hold the decisions that are the user's. They resolve when the user answers.

## The `coverage.json`

A plan describes code, and code changes. The moment it does, the plan may be wrong, and a wrong plan reads exactly like a right one. `coverage.json` records, per plan `.md` file, which code files the plan describes and the commit at which the two last agreed. A later commit to one of those files surfaces in `DRIFT.md`, so an agent looks at it and reconciles.

A flag is only as precise as the code is modular. A file that holds several concerns flags every plan that covers it, on every edit. When drift reveals such a file, split it.

1. **`coverage.json` is generated and never hand-edited.** The commands `rusu coverage add` and `rusu coverage remove` write it, and nothing else does.
2. **Coverage is stamped last, after the commit.** A stamp records the state at `HEAD`, so a file is committed before it is stamped.
3. **A plan never lists its own files.** Which files realize a plan is coverage's job.
4. **A fact lives in the plan whose coverage holds the code that carries it.** Other plans link to that plan instead of restating the fact.

The reasoning, the detail of these rules and the finished bar for a plan that describes code are in [CODE_BINDING.md](CODE_BINDING.md). Read it before working a plan that describes code.

## Information at different altitudes

The tree scopes a concern at different altitudes. The root `README.md` is scoped to the whole project. Its children are plan folders split into smaller concerns, and each README describes only its own concern. The READMEs are the spine a reader navigates along.

The plan `.md` files hold the intent and design of the actual implementation. What they offer over raw code is the intent behind it. Over their life they grow from a scratchpad into a complete specification.

At the very bottom are the code files. They are the raw implementation and the final truth about what the project does.

**Code never describes intent, so it holds no comments and no docstrings. A plan `.md` file never holds raw code.** Each side carries what the other cannot. [CODE_BINDING.md](CODE_BINDING.md) explains this handshake.

## A plan that is the work itself

Some plans describe no code. The plan `.md` file is then the artifact, such as the research, the design or the argued position. Nothing verifies it but its sources.

It has no entry in a `coverage.json`, so it is never stamped and never appears in `DRIFT.md`. `rusu plans find` reads coverage and does not find it, so search the plan prose instead.

- **Facts are sourced, inference is marked, and assumptions stay visible.** A reader never has to guess which one a sentence is.
- **The plan's `_docs/` folder holds the sources it reasons from, and never its conclusions.** A plan that kept its conclusions there would cite itself as evidence.
- **A named part is checked by hand.** Nothing flags a renamed part or a dropped numbered item. Whoever changes a name checks every use of it against its current definition.
- **The plan is finished when the artifact stands on its own.**

When the concern becomes something to build, its place in the tree stays the same. Its plan `.md` files gain coverage as the code lands, and [CODE_BINDING.md](CODE_BINDING.md) applies to them from then on.

## The lifecycle of a plan

A plan is not the same document at the start and the end of its life. It moves through these states. How a plan is worked from one state to the next is the agent's call.

### 1. Framed

The plan holds the problem statement, and the approach is `TBD`.

### 2. In flight

The approach and the steps evolve together as the plan is worked. A plan folder can be left and picked up by any agent, even in flight, so what is written must be trustworthy. The text holds only facts. Hunches, guesses and opinions stay out, because they steer the next agent before it has started.

### 3. Finalized

**A finished plan is its own documentation.**

- A plan that describes code reads as a specification. If the code vanished and every marker flipped to `[ ]`, the code could be rewritten from the plan without losing any behavior. It states the contract the code satisfies and does not catalog files. The bar is in [CODE_BINDING.md](CODE_BINDING.md).
- A plan that is the work itself stands on its own. A cold reader gets the frame, the method, the conclusions and the open uncertainty from the file.

## The `DRIFT.md`

`_rusu/plans/DRIFT.md` exists when code and plans are out of sync. Drift is always resolved. A session that finds the file reconciles all of its drift before anything else, whoever caused it, following [drift/CODE.md](drift/CODE.md). New work is never started on top of unreconciled drift. The file is generated and never hand-edited.

Drift that waits on the answer to a question is committed with the file, so another clone can resolve it once the answer is there.

## Navigation

The tree is travelled along its `README.md` files. A README states the concern of its folder, lists its children with their status, and points at what is next. So a reader reaches any plan `.md` file by reading only READMEs on the way down.

**A plan `.md` file is never read alone. Always read the `README.md` and `MEMORY.md` of the folder it sits in.** The README places the concern among its siblings and under its parent. The memory file keeps the agent from repeating a mistake.

Beyond those, read whatever the work needs, such as the parent's README, a sibling plan or a supporting doc. There is no fixed reading list and no fixed depth.

## Restructuring

A plan's approach and steps evolve as the work reveals itself. So does its shape. A plan `.md` file grows children and becomes a folder, two siblings turn out to be one concern, a folder's split stops matching the split the code settled on. Every shape in the tree was carved with less information than the agent in front of it has now. A shape that no longer fits its concern is the normal outcome of progress.

- **Restructuring is expected and encouraged.** The tree's value is that its shape mirrors the concern, and through it the code. A shape is never kept merely because it is the shape that is there.
- **Restructure to the shape you would carve today,** with everything now known. A half-fixed structure is one the next agent fixes again.
- **Restructuring is never a detour.** It is the work. When the reshape spans several plan folders, do all of them.
- **Leave no trace of the old shape.** Afterwards the tree reads as though it was always this way. No "moved from", no note explaining the split, no memory entry about the reorganization. Coverage travels with the plan `.md` files it belongs to.
- **A clear, mechanical reshape is yours to make. A reshape that is a real decision is a question to the user.**

## Starting a session

Drift comes before the request, as [The `DRIFT.md`](#the-driftmd) states.

The questions without a path come next, as [Asking the user](#asking-the-user) states.

The plans of the request are found before any work on it starts.

- Run `rusu plans find <term...>`. It maps paths and terms to the plans whose coverage holds them. It is read-only and always safe to run first.
- Search the prose of the plan `.md` files for the same terms, because a plan that is the work itself has no coverage.
- When no plan holds the request, place it with [INTAKE.md](INTAKE.md).

A plan is read together with its folder, as [Navigation](#navigation) states, and with its questions, as [Asking the user](#asking-the-user) states.

## Ending a session

The next agent arrives cold and reads only what you leave behind. So the tree is true at the moment you stop.

The steps below have a fixed order. A commit holds the plan folders as they were updated. A stamp records that commit. The drift check reads the stamps.

1. **Update the plan folders.** Set the markers and the cursor on everything you worked. When a marker changes, update the parent's marker and cursor too. Keep walking up while the change is still visible, and stop at the first parent whose own status is unaffected. Resolved open threads leave the list, and what they settled goes into the Approach. Only a fact that clears the memory bar reaches `MEMORY.md`. When the work changed what a fresh clone needs, such as a new tool, service or environment variable, also update [SET_UP_THIS_PROJECT.md](../SET_UP_THIS_PROJECT.md).
2. **Commit the code and the prose by named path,** with `git commit -- <path...>`.
3. **Stamp coverage as the final commit** when the plan describes code.
4. **Confirm no drift remains.**

When the work is pushed, the stamp is pushed with the commits it covers.

The commands and their failure cases are in [CLOSE_OUT.md](CLOSE_OUT.md). Read it before your first commit of a session.

## Working with git

Several agents share one working tree. These rules keep one agent's work safe from another's, and keep every stamp valid.

- **Commit only the paths you name.** A plain `git commit` after `git add` carries every staged path, including another agent's.
- **Never restore the working tree.** `git checkout -- <path>`, `git restore`, `git reset --hard`, `git clean` and `git stash` all revert uncommitted edits, whoever made them. An agent running one destroys work it cannot see. Read a committed version with `git show HEAD:<path>`.
- **Never squash, rebase or force-push.** Each replaces commits with new ones, and a stamp that points at a replaced commit reads as drift. A branch is merged with a merge commit.
- **Read [git/MERGE.md](git/MERGE.md) before you merge a branch.** A merge brings the plans and the stamps of two sides into one tree.
- **A merge conflict in a plan file is resolved by rewriting the plan.** Two changes touched one concern, and the plan states what is true with both in place.

The reasoning, the staged-path trap and the setup of a clone are in [git/WORKFLOW.md](git/WORKFLOW.md). Read it before your first commit in a repository that is new to you.

## Situations with their own manual

- A drift report too large to work file by file is handled with [drift/LARGE.md](drift/LARGE.md).
- A parent whose markers or cursor disagree with its child is repaired with [drift/MARKERS.md](drift/MARKERS.md).
- A cleanup pass takes one of these forms. A recurring run over the tree follows [cleanup/RUN.md](cleanup/RUN.md). A one-off sweep of code and structure follows [cleanup/CODE.md](cleanup/CODE.md). Cleaning the docs of one plan folder follows [cleanup/plan/](cleanup/plan/README.md). `_rusu/plans/cleanup.json` is the ledger of the runs. It is generated and never hand-edited.
- A fresh clone is set up with the runbook of the project, [SET_UP_THIS_PROJECT.md](../SET_UP_THIS_PROJECT.md).