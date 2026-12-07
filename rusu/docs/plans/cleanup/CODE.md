# Cleaning up code and structure

This is the procedure for a cleanup sweep. A sweep walks a body of written code, brings it back to the conventions, reconciles it against what the plans intended, and then asks whether it is shaped right, as code and as a plan tree. It runs over many folders and many sessions, so it is tracked in a campaign folder that dissolves when the sweep lands.

[plan/](plan/README.md) fixes how a plan's docs are written and never touches the code. A sweep starts at the code. When a sweep finds plan prose that is written wrong, it hands that to [plan/](plan/README.md).

## Why a sweep is worth its cost

Walk into a clean bathroom and you leave it clean. Walk into a dirty one and adding to the mess costs nothing, because the mess was already there. Code works the same way. Every file is written next to existing files and copies their shape, their naming and their level of care. So well-structured code is the precedent every later change is measured against. Mess is not paid for once. It compounds, because it authors the next mess.

That is why the later steps are worth more than the first. One clean folder among ten messy ones is an anomaly the next agent ignores. At nine in ten, the messy folder is the anomaly, and the system starts correcting itself. The payoff arrives late, so it never happens without a deliberate campaign.

**Do not be afraid of large tasks.** A sweep that does only the cheap local fixes has skipped the part that pays.

## The scripts a sweep uses

Run these from `rusu/scripts/`. [SYNC.md](../SYNC.md) is the full reference.

```
uv run find_plans <term...>                       which plans cover code matching these terms
uv run add_to_coverage <plan.md> <path...>        cover these paths under this plan, stamped at HEAD
uv run remove_from_coverage <plan.md> <path...>   drop these paths, or the whole key of a deleted plan when no path is given
uv run run_coverage [<folder>] --verbose          drift for the whole tree, or for the plans under one folder
```

- **`find_plans` takes search terms and not only a path.** A path answers who owns a file. Terms for a concept answer the question step 3 asks, which is what else in the tree looks like this.
- **`add_to_coverage` never removes.** When a sweep deletes or renames a file, the old entry stays until `remove_from_coverage` drops it. A deleted file never drifts, so nothing reminds you. Check a rewritten plan's entries against the files that exist before closing the slice.
- **A `README.md` covers no code.** Code that needs an owner needs a plan `.md` file.

## The campaign folder and its ledger

A sweep is tracked in a plan folder of its own, a child of `rusu/plans/` named for the campaign. It holds the ordinary `README.md` and `MEMORY.md`, plus a `ledger.md`. It has no `coverage.json`, because it specifies no code of its own. Code the sweep changes is stamped under the permanent plan that owns it.

The folder is temporary, and its README says so: "This is a working folder. When the sweep lands, its findings live in the plans that own them, and this folder is deleted." Anything that lives only in the campaign folder when the sweep ends was never finished.

Creating the folder reshapes the tree, so ask the user first. Once it exists, its own `QUESTIONS.md` holds every later question of the sweep. A campaign question does not belong to a permanent plan.

### Why the ledger exists

Cleanup findings arrive out of order and invalidate each other. An agent cleans folder X, then A, then Y. Only at Y does it become clear that X and Y were always one concern. Without a written record, that realization lands after X was closed and is dropped.

So the ledger holds one entry per slice, added as the slice closes.

```md
## files/editable/

**Slice:** the plan folder and its covered code
**Cleaned:** docstrings stripped. `blocks/read.py` split. The ordering rationale in `copy.py` moved to the folder's memory.
**Code vs plan:** the plan described a `restore_blocks` operation the code names `restore`. Resolved in the plan. Paged reads exist in the code and were absent from the plan. Resolved, written into the Approach.
**Structure:** left as is. Coverage matches the directory one to one.
**Suspicions:** a third place that builds a short summary of a reference from its citation data. Not yet a finding.
```

The Suspicions line is the one that matters most and the one an agent under momentum skips. A half-formed observation is worth nothing alone and is the whole finding once it has been written three times. Write it without judging it.

### Look back every few slices

Stop advancing and reread the ledger from the top. Ask whether anything learned since changes a call already made. A look-back typically catches these.

- A slice closed under a structure verdict that later slices contradict. Reopen it in the ledger.
- Several separate "this looks familiar" notes that are one duplication. That is now a finding.
- An open question that later work has answered. Answer it, act, and delete it.
- A slice whose structure looked fine alone and looks wrong beside a neighbour. Reopen it.

## Step 1: the code carries code and nothing else

Code files hold only code, and intent lives in the plans. The only comments that stay are the ones a tool needs, such as a pragma or a type-checker directive.

A comment that restates the code goes. A comment that explains why holds real information in the wrong place. Its content moves to the owning plan before the comment goes, and `uv run find_plans <path>` finds that plan. Behavior goes into the plan's Approach. A reason goes into its `MEMORY.md` when it clears the memory bar. Content that is neither goes with the comment. Rationale leaves the code only after someone has read it.

Then apply the project's conventions. The Supporting docs section of the root plan, [rusu/plans/README.md](../../../plans/README.md), links them.

Every cleanup edit preserves behavior. Moving a comment, tightening a type, splitting an oversized file and renaming a helper all qualify. An edit that changes what the system does is a bug fix or drift, and Where findings go routes it.

### Deleting dead code

Dead code never changes, so `DRIFT.md` never flags it. Find it from the places that decide what is reachable, such as a registry or a router. Walk them and list what they never reach. Search the whole repository for each candidate's public names before believing it is dead. Dead functions also hide inside live files.

A reviewer judges most edits by reading the diff. A deletion shows the lines that went and not the behavior that went with them. So these checks come before every deletion, on top of "nothing calls it".

- **Compare what it does, not only who calls it.** Code usually dies because a newer version replaced it. The old version may still do something the new one never learned. List what the old code does and find each item in the survivor. When the survivor lacks one, carry that behavior over or raise it.
- **Read the test names.** A test's name states a behavior the code promises, and that test is often its only guard. Before deleting a test with its code, confirm each named behavior still holds and is tested elsewhere.
- **Delete what only it used.** A helper written for the deleted code goes in the same change. Otherwise the sweep creates new dead code.
- **When a check is unclear, raise the deletion as a question.** Keeping dead code a little longer costs almost nothing. Losing a behavior costs a bug someone has to find again.

## Step 2: reconcile the code against the plan's intent

The code is the truth about what is built. The plan is the truth about what was intended. The sweep finds every place they disagree, in both directions.

Drift on the slice is reconciled first, following [drift/CODE.md](../drift/CODE.md). A sweep on top of known drift judges the code against plans that describe a different system.

### Both directions

A plan may run ahead of the code: an open step, a `[~]`, a `[+]` or a `TBD` Approach. That is intent doing its job. Every other disagreement is a finding.

- **The plan says something the code does not do.** A described behavior is missing, an invariant does not hold, or the Approach describes an older design.
- **The code does something no plan says.** This is the direction agents miss. Reading the plan and checking each claim finds only the first direction. To find this one, read the code and ask where each behavior is written down.

### Resolve or raise

Most findings are settled by reading. The plan lags behind a rename, so fix the plan. A described step has plainly landed, so mark it done. An undocumented behavior clearly belongs to one plan, so write it into that plan's Approach.

Raise a finding when settling it needs knowing what should be true and not what is true. Before raising, read the one file that would have to carry the property, as [drift/LARGE.md](../drift/LARGE.md) describes.

### What `DRIFT.md` cannot show

`DRIFT.md` lists covered files that changed since their stamp. These kinds of drift never show in it.

- **A file whose role changed while its contents did not.** The walk from Deleting dead code finds it. Anything live but unreachable has changed role.
- **Dead code.** It never changes, so it never drifts.
- **A plan whose words went stale while its files did not.** A plan can name a function or a constant that no longer exists. Take the names the plan uses and check each against the code, at the layer the plan describes. Each name needs its own check, so a find-and-replace across plans introduces errors.

### Retiring a plan whose code is gone

A plan for code that no longer exists reads as authoritative, and the next agent builds a wrong model from it. So the plan goes.

1. **Triage each claim.** A behavior of the current system goes to the Approach of the live plan that owns it. A reason goes to that plan's `MEMORY.md` when it clears the memory bar. Most claims are neither.
2. **Check each survivor against the code.** A fact often already lives in a live plan, or describes a problem the code has since fixed.
3. **Move the survivors** into the live plan as they are.
4. **Delete the plan,** drop its coverage, and repoint every link into it.

### Closing the reconcile

Coverage is stamped as each slice closes, and not at the end of the sweep. Files that were checked and found correct are stamped too. Without the stamp they stay flagged, and the next real change hides in the noise.

## Step 3: assess the structure

Steps 1 and 2 have answers that can be checked against a file. Step 3 takes judgement, and it is where the sweep pays off most.

Structure is two shapes judged together. One is the shape of the code: what forms a module, where the seams fall, and what is duplicated in places that do not know about each other. The other is the shape of the plan tree over it, and whether its plans fall at the same joints.

The plan tree mirrors the code tree. Where the two have different natural boundaries, the folder's README says so. A mismatch without that statement is a finding.

### Rule out bad shapes

Most areas have several good ways to divide them, so hunting for the best one wastes the sweep. The useful question is whether a shape is clearly wrong. These signs show that it is.

- **The same thing is built in several places that do not know about each other.**
- **Several unrelated concerns reach into one module.** Its users have nothing in common, so the module is a grab bag.
- **One concern is split across folders that always change together.** A split whose halves cannot move independently is not a real split.
- **A plan's coverage spans unrelated code, or several unrelated plans claim one code folder.**
- **A folder is named for a technique and not for a domain.** A `utils/` or `helpers/` that serves no single domain is a folder nothing owns.

A finding needs one of these signs. A shape that only differs from the one you would have chosen is fine. Record the verdict in the ledger and move on.

### Look outside the folder first

Every sign above is about the relationship between places, so none is visible from inside one folder. Before judging a slice, find its relatives. Run `find_plans` on the concepts the slice deals with. Search for its distinctive names, its shared types, and its calls to the same outside library. Read the neighbouring plans.

This is the expensive part, and every step 3 does it. A step 3 without it reports "structure fine" everywhere, which certifies the mess.

### Findings bigger than the slice

Some findings are too big for the sweep. Two trees should merge, several call sites need a shared base, or one concern should split in two. The sweep raises these and does not carry them out. Each is raised concretely: what is duplicated or wrongly split, the exact paths, the shape it would become, what that costs, and what the plan tree looks like afterwards. When the user accepts it, it becomes its own plan.

Size is no reason to hold back a finding. Each of several duplicated places looks fine alone. Only a sweep sees all of them.

### Where findings go

- Code and plans disagree about behavior: [drift/CODE.md](../drift/CODE.md).
- A parent and a child plan contradict each other: [drift/MARKERS.md](../drift/MARKERS.md).
- Plan prose at the wrong altitude, a catalog in place of a specification, or a stale cursor: [plan/](plan/README.md).
- Code that no plan covers: it needs a home, which reshapes the tree, as [drift/CODE.md](../drift/CODE.md) describes.
- A plan whose code is gone: Retiring a plan whose code is gone.
- Code that nothing reaches: Deleting dead code.
- Code that does the wrong thing: a bug. Bugs are fixed outside the sweep. Raise it with a reproduction, and say so when the sweep caused it.

### Home a file by what it does

The plan that owns an uncovered file is the one whose contract the file carries out. Read who imports the file to find that contract. Its path is not the answer, because two files in one folder often belong to different plans. A shared helper belongs to the plan that states the rule the helper enforces. When two plans could both own it, that is a step 3 finding to raise.

## Questions do not stall the sweep

A question goes into the campaign folder's `QUESTIONS.md`, in the format of [files/QUESTIONS.md](../files/QUESTIONS.md).

A question blocks only the item it is about. A sweep raises questions faster than the user answers them, and many answer themselves later. A duplication that could not be placed has an obvious home a few slices on. An agent that stops at the first open question never reaches the slices that would have answered it.

So a look-back that finds a question answered by later work resolves it like any answered question and deletes it. A question stays for the user only when the sweep cannot answer it.

## When the sweep is done

- Every slice has a ledger entry, and a final look-back leaves nothing to reopen.
- Every disagreement between code and plan is resolved or open in `QUESTIONS.md`.
- Every structural finding is fixed, routed to its procedure, or raised.
- `uv run run_coverage --verbose` exits clean.
- No plan for deleted code stands, and no deletion left orphaned code behind.
- Every lasting finding lives in the permanent plan that owns it, and the campaign folder is deleted.

A clean `run_coverage` means only that every covered file matches its stamp. A sweep that skipped the probes of step 2 is not done.
