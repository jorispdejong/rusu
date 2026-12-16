# Keeping the instructions true

## What & why

The instructions in `_rusu/` go stale as the project changes, and a stale statement reads exactly like a true one. A reader who wants to know how the instructions stay true has no page to go to. This plan holds the page at `/for-humans/maintaining-it/keeping-the-instructions-true`, from `content/80-for-humans/03-maintaining-it/02-keeping-the-instructions-true/index.md`. The manuals it explains are `engine/docs/SELF_MAINTENANCE.md` and the section Maintaining it of `engine/root/AGENTS.md`, with the plans of [self-maintenance/](../../../../engine/self-maintenance/README.md). How an instruction is written is held by [how-to-write-instructions.md](how-to-write-instructions.md), and how the plan folders stay true by [keeping-the-plans-true/](../keeping-the-plans-true/README.md).

## Approach

The page teaches `SELF_MAINTENANCE.md` as it stands, and the section of `AGENTS.md`. Its headings follow the ideas of the manual: why the instructions are kept true, what good looks like, and self-maintenance at work. Its contents list under In depth names How to write instructions.

Self-maintenance never touches the plan folders, because the user said "Self-maintenance only pertains to everything aside from the plan folders within _rusu/". The figure Self-maintenance at work draws it, and the prose says so too, leaving the plan folders to the agent that works a plan.

The page has three figures, each under a heading of its own. They live in `src/visual/pages/for-humans/maintaining-it/keeping-the-instructions-true/`. They follow the list Every page of the [README](../../README.md) of the section. Each has steps and a step rail and hides its narrated line. The working agent is `a7f2`, and a later agent takes the next name of `3c9e`, `e41b` and `9b05`.

### Why we need Rusu

Mess compounds, because every file is written next to existing files and copies them. `users.ts` holds one careless line, `user: any`. `a7f2` writes `orders.ts` and `carts.ts` next to it and copies its shape, the careless line too. Later files copy those copies, until seven files carry the careless line. Then `users.ts` is kept true instead, and every file written after it copies the care.

### What good looks like

The three things that hold: the system flows, what it says is true, and it never contradicts itself. `a7f2` enters through `AGENTS.md`, which sends it on to `PROJECT.md`, which leads it to `conventions/testing.md` the moment its work touches the tests. It believes every line it reads. Then it reads `plans/api.md`, which runs the tests another way, and it cannot ask which rule is meant. Once `plans/api.md` points to `testing.md`, one question has one rule.

### Self-maintenance at work

The user tells `a7f2` "Use bun, never npm.", which holds beyond the session. Under the quote a coral sheet "or when" names the other two moments of `AGENTS.md`: "the way of working changes" and "an instruction is false". `a7f2` spawns the subagent `3c9e`, hands it a brief of what it saw, only what no file holds, and goes on with its own task. The subagent follows `SELF_MAINTENANCE.md`, a manual of the engine. It reads `PROJECT.md`, which leads an agent to `conventions/tooling.md`, where the rule lives. It judges the change worth making, and the stale rule flashes. It rewrites that rule in place, from "Install with npm install." to "Install with bun install.", so one rule remains. A fresh clone installs with bun too, so it then goes to `SET_UP_THIS_PROJECT.md`, the runbook of the project, which flashes and takes a check, and a toast reads "2 lines changed". `SELF_MAINTENANCE.md` says that a change to `PROJECT.md` or to a convention also updates the runbook when it changes what a fresh clone needs. At rest `a7f2` stays at its task, and a new subagent under the next name of `e41b`, `9b05` and `5d10` does the same again.

`_rusu/` also holds the row `SET_UP_THIS_PROJECT.md` under `tooling.md`, and below it the row `plans/`, with the note "kept as plans are worked". The subagent never goes there, because self-maintenance covers everything in `_rusu/` except the plan folders.

A reason stands as a short note for as long as its step lasts, as on the page What is true now. At the quote it reads "a chat is gone with its session". Under the rule it reads "where a rule lives is its own call" when the subagent reads `PROJECT.md`, "worth it: the next agent would run npm" when it judges, "in doubt, the small change" when it rewrites, and "a fresh clone installs with bun too" when it goes to the runbook.

The brief and the manual stand together inside a dotted coral outline labelled "subagent", because they are what the subagent starts from. Three flows join the parts into one line. The quote of the user runs to the point where `a7f2` spawns the subagent. A coral flow hands the brief from that point into the outline. A blue flow leads from the manual to `PROJECT.md`, and the cyan flow leads on from there to `tooling.md`. The user said that without them the two boxes "hang freely in an empty space" and that it was "not that clear that there is a flow".

The wide composition sets the user and the task on the left, the outline in the middle with the manual above the brief, and `_rusu/` with `PROJECT.md` and `tooling.md` on the right. So the line runs right into the brief, up to the manual, right into `_rusu/` and down to the rule. The phone composition stacks them, with the brief above the manual.

The wide composition sets the sheet "or when" under the quote, and the phone composition stacks it under the quote too. The notes under the rule stand in `_rusu/` between `tooling.md` and the runbook, and the row `plans/` stands last.

## Steps

- [x] List the page below it.
- [x] Build the figures of the page.
- [ ] The user reviews the figures.

## Open threads

- The figures take their examples from the manual they explain, such as `users.ts`, `testing.md` and `tooling.md`. The list Every page of the [README](../../README.md) holds the same example on every page, `website/` with sign-in and account and `payments/` with refunds.
- [updates.md](../../../../engine/self-maintenance/updates.md) states more than the manual it describes, such as the change measured by its reach and the report a subagent ends on. The page follows the manual.
