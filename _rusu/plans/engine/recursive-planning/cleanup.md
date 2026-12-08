# Cleanup

Part of [recursive planning](README.md).

## Scope

The cleanup passes that keep a plan tree true over time. This covers the manuals of the passes, the skill that starts a run, the ledger that records which plan folders a cleanup settled, the commands that read and write it, and the lint that gives a slice its mechanical floor.

## Approach

### The passes

A cleanup pass takes one of these forms, and the agent manual names them in one line.

- **The run** is recurring and unattended, and `cleanup/RUN.md` is its manual. An agent cleans one area of the tree and its code slice by slice, marks each slice it settles, and stops at a budget. The next run resumes where the last one stopped, because the marks are its memory. A run asks nothing directly. A crossroad goes into the slice's `QUESTIONS.md`, and the run cleans around it.
- **The sweep** is a one-off campaign over code and structure, and `cleanup/CODE.md` is its manual. It brings the code back to the conventions, reconciles it against what the plans intend, and then asks whether the code and the plan tree are shaped right. It keeps a campaign folder with a ledger of its own, which dissolves when the sweep lands.
- **Cleaning one plan folder** fixes how its docs are written and never touches code. `cleanup/plan/` holds one manual per phase: shape, intent, placement, slots and staleness, and prose. One subagent runs each phase, and the edits land in one commit.

Every edit of a pass preserves behavior. A bug is raised with a reproduction. A reshape follows the rule of [manuals.md](manuals.md).

A run commits where the project manual says work is committed. Where the project works on task branches, a run has a branch of its own and continues on an unmerged branch of an earlier run.

The cleanup skill starts a run when the user types its command. It resolves what the user pointed at and hands over to the run manual. A plan folder as its argument makes that folder the area.

### The slice

A slice is one plan folder, which is a folder with a `README.md`. It holds the folder's own tracked `.md` files, every file its `coverage.json` names, and that `coverage.json`. The generated drift report is not part of it. A child folder whose name starts with an underscore or a dot is not scanned.

### The ledger

The ledger is `_rusu/plans/cleanup.json`. It is keyed by a folder's path inside the plan tree, and the root folder has the key `.`. Only `mark_cleaned` writes it.

An entry carries a verdict.

- **`cleaned`** and **`no-cleanup-needed`** record the commit they were taken at, and the files the slice held then. A later commit to any of those files, or to a file the slice holds now, makes the slice stale. So do a covered file that is gone at `HEAD` and a recorded commit git no longer knows.
- **`deferred`** covers its folder and everything beneath it, whatever changes there. It carries a note with the reason.

A slice with no entry reads as never cleaned. The ledger describes the current tree only. Every write prunes the entries whose folder is gone, and warns when a pruned entry was a deferral.

### Reading the state

A slice is in one of these states: never cleaned, stale, clean or deferred.

`cleanup_status` prints how many slices are in each state, over the whole scan and per area. An area is a top-level folder of the plan tree, and the root folder's own slice belongs to no area. The areas with the most slices that are never cleaned or stale come first. `--verbose` also lists every slice under its area. `--under <folder>` limits the scan to one folder of the tree.

`--pick` prints the work list of one area. The list holds the slices that are never cleaned or stale, in reverse order of their paths, so a child comes before its parent and the order is the same on every run. Over the whole tree it chooses the area with the most such slices, and the root folder's slice only when no area has one. With `--under`, the named folder is the area.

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
