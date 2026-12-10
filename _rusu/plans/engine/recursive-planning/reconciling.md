# Reconciling

## What & why

The drift report says which plans and code stopped agreeing, and it cannot say which side is right. The markers and the cursor of a parent can disagree with its child in the same way. An agent that meets either has to bring the two back into agreement without guessing.

The detector that finds the disagreement belongs to [drift.md](drift.md).

## Approach

Drift is always resolved, and it is resolved where it appears. When a session reconciles, that step is part of [the session](../session/README.md).

- `drift/CODE.md` is the reconcile loop. It covers reading the report, bringing a plan and its code back into agreement, giving a file no plan covers a home, the commands, and confirming that the drift is gone. Drift that waits on an answer in `QUESTIONS.md` stays, and the report is committed with it so another clone can resolve it. The report is committed in no other case.
- `drift/LARGE.md` is for a report of dozens of plans across unrelated concerns. Reconciling such a report file by file can miss a change that cuts across all of it. So the whole report is swept first, and it is reconciled in groups carved from that sweep.
- `drift/MARKERS.md` repairs a parent whose markers or cursor disagree with its child. The state of the children is the truth, and the parent is rewritten from it.
- `SYNC.md` is the reference. It holds the contract between plans and code, the boundary, coverage, each command with its arguments, what the detector reports, the format of the drift report and what the hooks do. The close-out and the drift manuals look things up in it.

Reconciling a plan follows the reshape rule of [manuals.md](manuals.md). A plainly correct change is the agent's own, and a real decision is a question.
