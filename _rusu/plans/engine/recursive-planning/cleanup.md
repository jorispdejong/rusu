# Cleanup

Part of [recursive planning](README.md).

## Scope

The ledger that records which plan folders a cleanup settled, the commands that read and write it, and the lint that gives a slice its mechanical floor. What a cleanup fixes is stated in the cleanup manuals of the engine.

## Approach

### The slice

A slice is one plan folder, which is a folder with a `README.md`. It holds the folder's own tracked `.md` files, every file its `coverage.json` names, and that `coverage.json`. The generated drift report is not part of it. A child folder whose name starts with an underscore or a dot is not scanned.

### The ledger

The ledger is `_rusu/plans/cleanup.json`. It is keyed by a folder's path inside the plan tree, and the root folder has the key `.`. Only `mark_cleaned` writes it.

An entry carries a verdict.

- **`cleaned`** and **`no-cleanup-needed`** record the commit they were taken at, and the files the slice held then. A later commit to any of those files, or to a file the slice holds now, makes the slice stale. So do a covered file that is gone at `HEAD` and a recorded commit git no longer knows.
- **`deferred`** covers its folder and everything beneath it, whatever changes there. It carries a note with the reason.

A slice with no entry reads as never cleaned. The ledger describes the current tree only. Every write prunes the entries whose folder is gone, and warns when a pruned entry was a deferral.

### Reading the state

`cleanup_status` prints the state of every slice, grouped by area. An area is a top-level folder of the plan tree, and the root folder's own slice belongs to no area. `--under <folder>` limits the scan to one folder of the tree.

`--pick` prints the work list of one area, deepest folders first, so a child comes before its parent and the order is the same on every run. Over the whole tree it chooses the area. With `--under`, the named folder is the area.

### Marking

`mark_cleaned <folder>` records `cleaned`, and `--no-cleanup` records `no-cleanup-needed`. Both are stamped at `HEAD`. A note is optional.

A mark says the slice is settled, so it is refused while one of these holds.

- A file of the slice is untracked or has uncommitted changes.
- Coverage names a file that is gone at `HEAD`.
- A covered file changed after its stamp.
- A plan doc of the slice links to a path that does not exist.
- A deferral covers the slice.

`--defer` needs a note. `--undefer` lifts a deferral at the folder it was set on. `--reopen` withdraws a verdict, and the slice reads as never cleaned again.

The ledger is written like the coverage files, and the command prints the commit lines for it.

### The lint

`doc_lint <folder>` reports these things for one slice, and exits non-zero when it reports any.

- **Broken links** in the slice's plan docs. Links inside a code span or a fenced block are skipped, and so are external links and anchors.
- **Names with no match in the code.** A name is taken from a code span when it looks like code, such as a path, a dotted name or a name with an underscore or mixed case. A name that ends in the extension of a tracked file is checked as a file name only. Other names are searched in the code inside the boundary. With an empty boundary the search covers everything outside the plan tree and the installed manuals.
- **Comments and docstrings** in the covered Python files. A pragma or directive a tool needs is not a comment. Every docstring is reported, including one a framework requires.

The lint is a floor. It cannot see a false claim about a name that still exists.

## Steps

- [x] The ledger, the status command and the mark command
- [x] The lint
- [ ] A comment check for languages other than Python

## Open threads

- Whether the comment check for other languages stays in the lint or becomes a staged-file rule of the project.
- The lint enforces the comment rule, which a project holds as a convention.
