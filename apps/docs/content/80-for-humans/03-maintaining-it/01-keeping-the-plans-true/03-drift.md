# Drift

A plan that describes code goes wrong the moment its code changes. A wrong plan reads exactly like a right one. So each plan is bound to its code, and a change to the code reaches the plan.

## Every change is flagged

Bringing a plan in line with its code is cheap. An agent reads the two side by side and rewrites the plan. Noticing that a plan needs it is the hard part. So one thing has to hold, that no change to the code passes unflagged. A boundary takes in all the code of the project. Every file inside it is bound to a plan. A change to a file is flagged at its plan, and an agent brings the plan in line.

## Bound through coverage

The project has a history, a rail of commits under it. `coverage.json` sits beside the plan in its plan folder. It ties a plan file to the code files it describes, each with a stamp. A stamp is the commit in the history at which plan and file last agreed, so the binding is held in git. Only a plan file is bound to code, and a README covers none. The file is written by a command, never by hand.

## A change reaches the plan

An agent changes the code of refunds so that refunds go to store credit, and commits it. The plan still says that refunds go to the card, and it reads as true as before. It is stale. Because the file changed after its stamp, `DRIFT.md` appears in the plan folders and flags the plan. The flag is certain, because it reads only the history. Whether the plan is still right is left to an agent. Editing a plan never causes drift, because drift runs only from the code to the plan.

An agent then reads the flagged plan and its code side by side. When the plan is wrong, the agent rewrites it to what the code does now. When the plan was still right, it leaves the text as it is. Either way the file is stamped again at the newest commit, and `DRIFT.md` is gone.

## A file no plan covers

A new code file that no plan covers is flagged in `DRIFT.md` too. It is never left alone. It gets a plan, and it is covered and stamped.
