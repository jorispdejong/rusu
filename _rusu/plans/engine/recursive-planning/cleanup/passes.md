# Passes

## What & why

A cleanup is asked for in different situations. One is a recurring run with nobody present. One is a single campaign over code and structure. One is the docs of one plan folder. Each needs its own limits on what the agent touches and on how it asks.

The record a run leaves belongs to [ledger.md](ledger.md).

## Approach

A cleanup pass takes one of these forms, and the agent manual names them in one line.

- **The run** is recurring and unattended, and `cleanup/RUN.md` is its manual. An agent cleans one area of the tree and its code slice by slice, marks each slice it settles, and stops at a budget. The next run resumes where the last one stopped, because the marks are its memory. A run never asks a question about a slice directly. A crossroad goes into the slice's `QUESTIONS.md`, and the run cleans around it.
- **The sweep** is a one-off campaign over code and structure, and `cleanup/CODE.md` is its manual. It brings the code back to the conventions, reconciles it against what the plans intend, and then asks whether the code and the plan tree are shaped right. It keeps a campaign folder with a ledger of its own, which dissolves when the sweep lands.
- **Cleaning one plan folder** fixes how its docs are written and never touches code. `cleanup/plan/` holds one manual per phase: shape, intent, placement, slots and staleness, and prose. One subagent runs each phase, and the edits land in one commit.

Every edit of a pass preserves behavior. A bug is raised with a reproduction. A reshape follows the rule of [manuals.md](../manuals.md).

A run commits where the project's work is committed. Where the project works on task branches, a run has a branch of its own and continues on an unmerged branch of an earlier run. With no such branch and a project where only the user opens one, the run stops and asks the user for it, because without a branch it can commit nothing.

A prompt of the library starts a run, and [library/prompts.md](../../../library/prompts.md) owns it. The user sends it by naming its file. It sends the agent to the run manual, and a plan folder named with it makes that folder the area.
