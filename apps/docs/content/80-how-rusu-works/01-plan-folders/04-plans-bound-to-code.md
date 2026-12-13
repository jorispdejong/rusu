# Plans bound to code

A plan that describes code goes wrong the moment its code changes. A wrong plan reads exactly like a right one. So each plan is bound to its code, and a change to the code reaches the plan.

## A plan goes stale

The project now has a history, a rail of commits under it. An agent changes the code of refunds so that refunds go to store credit, and a commit lands on the history. The plan of refunds still says that refunds go to the card. Nothing about it looks wrong. The next agent reads it, trusts it, and builds on something that no longer exists.

## Coverage

`coverage.json` sits beside the plan in its plan folder. It ties a plan file to the code files it describes, each with a stamp. A stamp is the commit at which plan and file last agreed. Only a plan file is bound to code, and a README covers none. The file is written by a command, never by hand.

## Drift

A commit that changes a covered file after its stamp is drift. `DRIFT.md` appears in the plan folders and names the plan that may be out of date. The flag is certain, because it reads only the history. Whether the plan is still right is left to an agent. Editing a plan never causes drift, because drift runs only from the code to the plan.

## Reconciling

An agent reads the flagged plan and its code side by side. When the plan is wrong, the agent rewrites it to what the code does now. Then the file is stamped again at the newest commit, and `DRIFT.md` is gone. When the plan was still right, the file is only stamped again.

## A file no plan covers

A new code file that no plan covers is flagged in `DRIFT.md` too. It is never left alone. It gets a plan, and it is covered and stamped.
