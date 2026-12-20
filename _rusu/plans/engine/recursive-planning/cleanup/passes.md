# Passes

## What & why

A cleanup is asked for in different situations. One is a recurring run with nobody present. One is a single campaign over code and structure. One is the docs of one plan folder. Each needs its own limits on what the agent touches and on how it asks.

The record a run leaves belongs to [ledger.md](ledger.md).

## Approach

A cleanup pass takes one of these forms. The agent manual names them in one line.

- **The run** is recurring and unattended, and the prompt that starts it says the user is away. Its manual is `cleanup/RUN.md`. An agent cleans one area of the tree and its code slice by slice, marks each slice it settles, and goes on until the area is clean. The number of slices has no limit. A run that stops early is resumed by the next one, because the marks are its memory. A crossroad is raised as a question about the slice, and the run cleans around it. Before its first slice, a run reads the answered questions of its area and acts on each. It leaves a question under a deferred folder as it is, because a deferral hides everything in its subtree.
- **The sweep** is a one-off campaign over code and structure. Its manual is `cleanup/CODE.md`. It brings the code back to the conventions, reconciles it against what the plans intend, and then asks whether the code and the plan tree are shaped right. It keeps a campaign folder with a ledger of its own. The folder dissolves when the sweep lands.
- **Cleaning one plan folder** fixes how its docs are written and never touches code. Its phases are shape, intent, placement, slots and staleness, and prose. `cleanup/plan/` holds one manual for each. One subagent runs each phase, and the edits of all phases land in one commit.

Every edit of a pass preserves behavior. A bug is raised with a reproduction. A reshape follows the rule of [manuals.md](../manuals.md).

A run commits where the project's work is committed. Where the project works on task branches, a run has a branch of its own. It continues on an unmerged branch of an earlier run when one exists. Where only the user opens branches and no such branch exists, the run stops, and its report asks the user for one. Without a branch it can commit nothing.

A prompt of the library starts a run. [library/prompts.md](../../../library/prompts.md) owns that prompt. A plan folder named along with the prompt becomes the area of the run.
