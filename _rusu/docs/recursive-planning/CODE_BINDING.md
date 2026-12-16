# A plan that describes code

[INSTRUCTIONS.md](INSTRUCTIONS.md) states the rules of coverage. This manual holds the reasoning behind them and the bar a finished plan meets.

## Why coverage exists

A plan describes code, and code changes. The moment it does, the plan may be wrong, and nobody can tell, because a wrong plan reads exactly like a right one. An agent that trusts a stale plan builds on a description of a system that no longer exists. This is the central danger of the whole system.

Judging whether a plan is still correct is cheap, and agents are good at it. Noticing that it needs judging is the hard part.

`coverage.json` records, per plan `.md` file, which code files the plan describes and the commit at which the two last agreed. That turns "is this plan still accurate?" into "has this file been committed to since that commit?". Git answers the second question with certainty. A changed file surfaces in `_rusu/plans/DRIFT.md`, so an agent looks at it and reconciles. No change passes unexamined.

A flag is not an accusation. Often the prose is still true, and the file is stamped again.

## The handshake between code and plan

The plan `.md` files carry the intent, which the code cannot show. The code carries the implementation, which is the final truth about what the project does. Each side holds what the other cannot.

So code never describes intent and holds no comments or docstrings, and a plan `.md` file never holds raw code. Everything else can be read off one side or the other. The contract between the two is the one seam that needs a binding, and `coverage.json` is that binding.

## Which plans cover code

Only a plan `.md` file covers code. A `README.md` coordinates its children and covers nothing.

A `coverage.json` sits in the folder of the plan `.md` files it serves and is keyed by their file names. A file may be covered by more than one plan. A change to it then flags each of them.

## Where a fact lives

A fact lives in the plan whose coverage holds the code that carries it. Other plans link to that plan instead of restating the fact. A change to the code then flags the one plan that states it.

When several plans cover the same code, the full description lives in the plan a reader most likely opens for it, and the others link there. Two things may still appear in a linking plan for orientation: a single number, such as a budget or a limit, and a one-clause mention of a caller.

## One concern per file

Coverage is per file, so a file is the smallest thing that can be flagged. What a file contains decides how precise every flag is.

- A file used by one concern flags only that concern's plan. The agent reading the flag knows the change is theirs to judge.
- A file holding several unrelated concerns flags every plan covering any of them, on every edit. Most of those flags are false alarms. An agent that keeps meeting false alarms stops reading them carefully.

A poorly modularized codebase trains agents to skim the one signal that protects the plans. When drift reveals such a file, split it before anything else. Splitting the file so each concern owns its own is ordinary code work. It needs no question, only the coverage pointed at the new files.

## Stamping

A stamp records `HEAD`, so a file is committed before it is stamped, and the stamp is the last commit of the work. A file edited after its stamp reads as changed. The commands are in [CLOSE_OUT.md](CLOSE_OUT.md), and the full reference is [SYNC.md](SYNC.md).

## The finished bar

A finished plan reads as a specification. If the code vanished and every marker flipped to `[ ]`, the code could be rewritten from the plan without losing any behavior.

**Specify behavior, do not catalog code.** The most common failure is a catalog: the files, and roughly what each does, in one-line glosses that point at the code. That is navigation. A reader cannot rebuild from it.

A finished Approach states the contract the code satisfies. That is the invariants it holds, the order of its operations, its behavior on errors and edge cases, and its limits and concurrency rules. It is the lasting behavioral layer, at the level a reimplementer needs. It leaves out the volatile layer, such as exact queries and line-by-line logic.

Behavior never belongs in `MEMORY.md`. The Approach holds the what, and the memory file holds the why.
