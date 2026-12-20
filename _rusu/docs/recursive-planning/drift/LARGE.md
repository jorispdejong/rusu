# Large drift

[CODE.md](CODE.md) assumes a report small enough to work file by file. That breaks down when the report is large and part of its drift traces back to one architectural change. Such a change touches far more of the tree than any single folder shows. This manual is for that case.

## Sweep the whole report before reconciling any of it

Classify every flagged file before rewriting a plan or stamping any coverage. A file is either incidental or real drift. Real drift may belong to a change that cuts across the tree. The sweep runs at two levels.

1. **The shape of each commit, once per commit.** For every commit the report cites, sample a few of the files it touched. A commit is mechanical when it applies one transformation uniformly, such as a rename, an import rewrite or formatting. A file in it is presumed incidental unless it diverges. A commit is mixed when it bundles independent real changes, and then every file needs its own look.
2. **Each file against the shape of its commit.** A file that matches the shape is incidental and gets one line. A file that diverges is real drift and gets a short summary of what changed. As real drift accumulates, cluster the files by what they share, such as a new import, a deleted mechanism or a new call site. A cross-cutting change gets its name from that clustering.

A mixed commit can still hold files that only changed format. The per-file check catches that.

A slice chosen by folder can be a shallow cut through a much larger change. Reconciling that slice alone yields a plan that is locally consistent and wrong about the larger shift. The sign is real drift that traces to the same commits as unrelated-looking plans elsewhere in the report. When that shows, stop the slice and characterize the commit against the whole report.

The sweep produces a map and touches neither plans nor coverage. A file classified as incidental is still stamped later, under the group that claims its plan.

## Reconcile in groups carved from the sweep

Carve the groups from what the sweep found. They need not match the folder tree. A cross-cutting change can be its own group across several subtrees. Each group runs these steps.

1. **Document.** For the files with real drift, write the plan fresh from the code as it stands, to the finished bar in [CODE_BINDING.md](../CODE_BINDING.md). Before overwriting a plan, read its old Intent and Approach. The code is the truth about behavior, and that does not license dropping the reason the old plan gave. When the old plan names a concern the code no longer addresses, resolve which side is right.
2. **Reconcile.** A plan that merely lags is realigned directly. A structural question is raised as a question about the plan, and that line of work stops there. Such questions are whether a concern needs splitting and whether a new pattern needs its own plan.
3. **Close out.** Stamp the coverage of every plan touched, and confirm with `rusu drift check <folder> --verbose` that the report no longer flags the group.

## Settle an old intent by reading the file that would carry it

An old plan may argue for a property, such as "only the cited items are ever fetched". It can be unclear whether a refactor dropped that property on purpose or lost it by accident. Find the one current file that would have to implement the property if it survived, and read it. The property is visible there in a few lines, and so is its absence.

A commit message rarely discusses every property of every design it touches. Its silence is evidence of nothing. A property that matters is carried by something concrete, and that is a smaller thing to read than the question of what was intended.

This often settles a conflict with no question to the user. Check the code before assuming the user is needed.

## Coverage after a rewrite

A rewritten plan covers a different set of files than before. `rusu coverage add` adds and updates the paths it is given and removes nothing.

- **A plan `.md` file that is renamed or merged away** leaves its whole coverage orphaned. Drop it with `rusu coverage remove <plan.md>` and no paths.
- **A plan that survives but covered files now deleted** keeps those entries until each is dropped with `rusu coverage remove <plan.md> <path...>`.

Check the plan's coverage from before the rewrite against the files that exist now. The stamp is finished after that.
