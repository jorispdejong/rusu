# Keeping the instructions true

## What & why

The instructions in `_rusu/` go stale as the project changes, and a stale statement reads exactly like a true one. A reader who wants to know how the instructions stay true has no page to go to. This plan holds the page at `/how-rusu-works/maintaining-it/keeping-the-instructions-true`, from `content/80-how-rusu-works/03-maintaining-it/02-keeping-the-instructions-true/index.md`. The manuals it explains are `engine/docs/SELF_MAINTENANCE.md` and the section Maintaining it of `engine/root/AGENTS.md`, with the plans of [self-maintenance/](../../../../engine/self-maintenance/README.md). How an instruction is written is held by [how-to-write-instructions.md](how-to-write-instructions.md), and how the plan folders stay true by [keeping-the-plans-true/](../keeping-the-plans-true/README.md).

## Approach

The page teaches `SELF_MAINTENANCE.md` as it stands, and the section of `AGENTS.md`. Its headings follow the ideas of the manual: why the instructions are kept true, what good looks like, and self-maintenance at work. Its contents list under In depth names How to write instructions.

Self-maintenance never touches the plan folders, because the user said "Self-maintenance only pertains to everything aside from the plan folders within _rusu/". The prose of the page says so, and leaves the plan folders to the agent that works a plan.

The page has three figures, each under a heading of its own. They live in `src/visual/pages/how-rusu-works/maintaining-it/keeping-the-instructions-true/`. They follow the list Every page of the [README](../../README.md) of the section. Each has steps and a step rail and hides its narrated line. The working agent is `a7f2`, and a later agent takes the next name of `3c9e`, `e41b` and `9b05`.

### Why we need Rusu

Mess compounds, because every file is written next to existing files and copies them. `users.ts` holds one careless line, `user: any`. `a7f2` writes `orders.ts` and `carts.ts` next to it and copies its shape, the careless line too. Later files copy those copies, until seven files carry the careless line. Then `users.ts` is kept true instead, and every file written after it copies the care.

### What good looks like

The three things that hold: the system flows, what it says is true, and it never contradicts itself. `a7f2` enters through `AGENTS.md`, which sends it on to `PROJECT.md`, which leads it to `conventions/testing.md` the moment its work touches the tests. It believes every line it reads. Then it reads `plans/api.md`, which runs the tests another way, and it cannot ask which rule is meant. Once `plans/api.md` points to `testing.md`, one question has one rule. The prose says that where a statement lives decides who reads it.

### Self-maintenance at work

The user tells `a7f2` "Use bun, never npm.", which holds beyond the session. `a7f2` spawns the subagent `3c9e`, hands it a brief of what it saw, only what no file holds, and goes on with its own task. The subagent follows `SELF_MAINTENANCE.md`, a manual of the engine. It reads `PROJECT.md`, which leads an agent to `conventions/tooling.md`, where the rule lives. It rewrites that rule in place, from "Install with npm install." to "Install with bun install.", so one rule remains, and a toast reads "1 line changed". At rest `a7f2` stays at its task, and a new subagent under the next name of `e41b`, `9b05` and `5d10` does the same again.

The wide composition sets the user and the task on the left, the brief and the manual in the middle, and `_rusu/` with `PROJECT.md` and `tooling.md` on the right. The phone composition stacks them.

The prose of the page names the three moments of `AGENTS.md` to spawn a subagent, how the subagent judges whether a change is worth making, and that a new rule rewrites an old one.

## Steps

- [x] List the page below it.
- [x] Build the figures of the page.
- [ ] The user reviews the figures.

## Open threads

- The figures take their examples from the manual they explain, such as `users.ts`, `testing.md` and `tooling.md`. The list Every page of the [README](../../README.md) holds the same example on every page, `website/` with sign-in and account and `payments/` with refunds.
- [updates.md](../../../../engine/self-maintenance/updates.md) states more than the manual it describes, such as the change measured by its reach and the report a subagent ends on. The page follows the manual.
