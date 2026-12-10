# Intent

## What & why

Drift flags a plan when its code changes, and it sees nothing else. A plan that is badly written, a fact that sits in two plans, a tree whose shape stopped matching the code and code that left the conventions all read as healthy.

## Approach

Cleanup passes go over the plan tree and its code and bring both back to the rules. A ledger records which plan folders a pass settled, so the next pass resumes where the last one stopped. A lint gives each plan folder a mechanical floor.

The unit of a pass is the slice. A slice is one plan folder, which is a folder with a `README.md`. It holds the folder's own tracked `.md` files, every file its `coverage.json` names, and that `coverage.json`. The generated drift report is not part of it. A child folder whose name starts with an underscore or a dot is not scanned.

# Plans

- [x] [passes.md](passes.md) -> the forms a cleanup pass takes, their manuals and the prompt that starts a run
- [x] [ledger.md](ledger.md) -> the record of which slices are settled, and the commands that read and write it
- [~] [lint.md](lint.md) -> the mechanical check of one slice

# Cursor

[lint.md](lint.md) keeps one open step, the comment check for languages other than Python.

# Open threads

No open threads yet.
