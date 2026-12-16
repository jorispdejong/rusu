# Cleaning a plan folder

Read [INSTRUCTIONS.md](../../INSTRUCTIONS.md). The quality of the plan folders underpins the whole codebase, so cleaning one is worth more than the time it takes.

Orchestrate subagents to clean a plan folder. Apply these phases in order.

1. [Shape](1_shape.md)
2. [Intent](2_intent.md)
3. [Placement](3_placement.md)
4. [Slots and staleness](4_slots.md)
5. [Prose](5_prose.md)

Spawn one subagent per phase. Each one gets this prompt.

> Execute <instruction-file> for <plan-folder>. Edit, but do NOT commit your changes.

After every phase has run, commit all the edits in one commit by named path. Other agents are often working in the repository, so commit only your own changes.
