# Ledger

## What & why

A cleanup covers the tree over many runs. Each run starts cold. A run cannot tell a settled slice from an untouched one, or from one that changed after it was settled.

Why a pass works slice by slice belongs to [the cleanup README](README.md).

## Approach

### The files of a slice

A slice is a plan folder, which is a folder with a `README.md`. It holds the folder's own tracked `.md` files, every file its `coverage.json` names, and that `coverage.json`. The generated drift report is not part of it. A child folder whose name starts with an underscore or a dot is not scanned.

### The record

The ledger is `_rusu/plans/cleanup.json`. It is keyed by a folder's path inside the plan tree. The root folder has the key `.`. Only `rusu cleanup mark` writes it.

An entry carries a verdict.

- **`cleaned`** and **`no-cleanup-needed`** record the commit they were taken at, and the files the slice held then. A later commit to any of those files, or to a file the slice holds now, makes the slice stale. So do a covered file that is gone at `HEAD` and a recorded commit git no longer knows.
- **`deferred`** covers its folder and everything beneath it, whatever changes there. It carries a note with the reason.

A slice with no entry reads as never cleaned. The ledger describes the current tree only. Every write prunes the entries whose folder is gone, and warns when a pruned entry was a deferral.

### Reading the state

Each slice has one of the states "never cleaned", "stale", "clean" and "deferred".

`rusu cleanup status` prints how many slices are in each state, over the whole scan and per area. An area is a top-level folder of the plan tree. The root folder's own slice is counted on its own, outside every area. The areas with the most slices that are never cleaned or stale come first. `--verbose` also lists every slice under its area. `--under <folder>` limits the scan to one folder of the tree.

`--pick` prints the work list of one area. The list holds the slices that are never cleaned or stale. They come in reverse order of their paths, so a child comes before its parent and every run gets the same order. Over the whole tree it chooses the area with the most such slices, and the root folder's slice only when no area has one. With `--under`, the named folder is the area.

### Marking

`rusu cleanup mark <folder>` records `cleaned`, and `--no-cleanup` records `no-cleanup-needed`. Both are stamped at `HEAD`. A note is optional.

A mark says the slice is settled, so it is refused while one of these holds.

- A file of the slice is untracked or has uncommitted changes.
- Coverage names a file that is gone at `HEAD`.
- A covered file changed after its stamp, or its stamp names no commit.
- A plan doc of the slice links to a path that does not exist.
- A deferral covers the slice.

`--defer` needs a note. `--undefer` lifts a deferral at the folder it was set on. `--reopen` withdraws a verdict, and the slice reads as never cleaned again.

How the ledger is written, and the commit lines the command prints for it, belong to [shared-code.md](../shared-code.md).
