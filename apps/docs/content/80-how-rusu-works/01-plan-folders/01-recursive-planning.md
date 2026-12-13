# Recursive planning

A plan is a folder or a file in the tree of plans. It says what one part of the project is and why, and the tree shows where the work on each part stands.

## One plan up close

A plan with parts of its own is a plan folder. It holds a README, its memory and its child plans. A plan with no parts of its own is a single plan file. The README marks the status of each child, and its cursor points at what is next, so the tree shows where the work stands. A plan states what is true now. A plan that describes code is bound to it. When that code changes, the plan is flagged as out of date, and the agent rewrites it to what is true now.
