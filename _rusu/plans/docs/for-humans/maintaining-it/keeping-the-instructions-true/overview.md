# Keeping the instructions true

## What & why

The instructions in `_rusu/` go stale as the project changes, and a stale statement reads exactly like a true one. A reader who has seen an agent follow the instructions does not yet see who changes them, or when.

This plan holds the page at `/for-humans/maintaining-it/keeping-the-instructions-true`, from `content/80-for-humans/03-maintaining-it/02-keeping-the-instructions-true/index.md`. The page explains `engine/docs/SELF_MAINTENANCE.md` and the section Maintaining it of `engine/root/AGENTS.md`. The plan of the manual is [updates.md](../../../../engine/self-maintenance/updates.md), and the plan of the section is [entry-files.md](../../../../engine/entry-files.md). How an instruction is written is held by [how-to-write-instructions.md](how-to-write-instructions.md). How the plan folders stay true is held by [keeping-the-plans-true/](../keeping-the-plans-true/README.md).

## Approach

The page teaches `SELF_MAINTENANCE.md` and the section of `AGENTS.md` as they stand. Its headings follow the ideas of the manual. They are why the instructions are kept true, what good looks like, and self-maintenance at work. Its contents list under In depth names How to write instructions.

Self-maintenance never touches the plan folders, as [self-maintenance/](../../../../engine/self-maintenance/README.md) holds. The figure Self-maintenance at work draws this. The prose of the page says it too, and adds that the agent that works a plan keeps the plan folders.

The figures of the page follow the list Every page of the [README](../../README.md) of the section. In Why we need Rusu and What good looks like, a later agent takes the next name of `3c9e`, `e41b` and `9b05`.

### Why we need Rusu

Mess compounds, because every file is written next to existing files and copies them.

`users.ts` holds one careless line, `user: any`. `a7f2` writes `orders.ts` and `carts.ts` next to it and copies its shape, with the careless line. Later files copy those copies, until seven files carry the careless line. Each careless file carries the mark of what is out of date. A line of text counts the files as they grow from one to three to seven. Then all seven marks ping at once.

Then `users.ts` is kept true instead. The careless copies go, and every later file copies the care. The same line now counts the files that carry the care.

The wide composition labels the files as the precedent, the copies and the copies of copies. At rest a later agent writes the careful copies again, and each one lands with a check.

### What good looks like

In good instructions the system flows, what it says is true, and it never contradicts itself. A sheet names these properties from the start. Each takes a check at the step that shows it.

`a7f2` enters through `AGENTS.md`, which sends it on to `PROJECT.md`. That file leads it to `conventions/testing.md` the moment its work touches the tests. `a7f2` believes every line it reads, and each file it has read takes a check. Then it reads `plans/api.md`, to which a flow from `AGENTS.md` leads. The rule in that file states another way to run the tests. `a7f2` cannot ask which rule is meant. Both rules flash, with a coral call between them. The rule in `plans/api.md` is then rewritten as a link to `testing.md`, with a flow between the two files. So one question has one rule. That link has the arrow of a link in [manual-row.md](manual-row.md), without its underline.

### Self-maintenance at work

The user tells `a7f2` "Use bun, never npm.", which holds beyond the session. Under the quote a coral sheet "or when" names the other moments of `AGENTS.md`. They are "the way of working changes" and "an instruction is false".

`a7f2` spawns the subagent `3c9e` and goes on with its own task. It hands the subagent a brief of what it saw. The brief holds only what no file holds.

The subagent follows `SELF_MAINTENANCE.md`, a manual of the engine. It reads `PROJECT.md`, which leads an agent to `conventions/tooling.md`, where the rule lives. It judges the change worth making, and the stale rule flashes. It rewrites that rule in place, from "Install with npm install." to "Install with bun install.". One rule remains, and a note in the sheet says so.

A fresh clone installs with bun too. So the subagent goes on to `SET_UP_THIS_PROJECT.md`, the runbook of the project. The runbook flashes and takes a check. On the wide composition a toast reads "2 lines changed". When a change reaches the runbook is held by [updates.md](../../../../engine/self-maintenance/updates.md).

At rest `a7f2` stays at its task. A new subagent, under the next name of `e41b`, `9b05` and `5d10`, does the same again.

The last row of `_rusu/` is `plans/`, with the note "kept as plans are worked". The subagent never goes there.

Each step below gives its reason in a note, which pops at the step and leaves after it. What a note is stands in [example.md](../../example.md). The first note stands at the quote, and the others stand under the rule.

- **The user speaks:** "a chat is gone when its session ends".
- **The subagent reads `PROJECT.md`:** "where a rule lives is its own call".
- **It judges the change:** "worth it: the next agent would run npm".
- **It rewrites the rule:** "in doubt, the small change".
- **It goes to the runbook:** "a fresh clone installs with bun too".

The brief and the manual are what the subagent starts from. So they stand together inside a dotted coral outline labelled "subagent". These flows join the parts into one line.

- The flow of the user runs from the quote to the point where `a7f2` spawns the subagent.
- A coral flow hands the brief from that point into the outline.
- A blue flow leads from the manual to `PROJECT.md`.
- A cyan flow leads on from `PROJECT.md` to `tooling.md`.

The wide composition sets the user and the task on the left. The outline stands in the middle, with the manual above the brief. `_rusu/` stands on the right. So the line runs right into the brief, up to the manual, right into `_rusu/` and down to the rule. The phone composition stacks these groups, with the brief above the manual.

In both compositions the sheet "or when" stands under the quote. `_rusu/` holds `PROJECT.md`, `tooling.md`, the runbook and `plans/`, from top to bottom. The notes under the rule stand between `tooling.md` and the runbook.

## Steps

- [x] Write the page, with its contents list.
- [x] Build the figures of the page.
- [x] The user reviews the figures.

## Open threads

- Whether the link written into `plans/api.md` gets the underline of the other links is asked in `q-8e46`.
