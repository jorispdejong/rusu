# Intent

## What & why

Drift flags a plan when its code changes. It sees nothing else. So a badly written plan reads as healthy. So do a fact that sits in two plans, a tree whose shape does not match the code, and code that breaks the conventions.

## Approach

A cleanup pass goes over the plan tree and its code. It brings both back to the rules. A ledger records which plan folders a pass settled, so the next pass resumes where the last one stopped. A lint gives each plan folder a mechanical floor.

The unit of a pass is the slice. A slice is one plan folder, which is a folder with a `README.md`. It holds the docs of the folder and the code they cover. [ledger.md](ledger.md) says exactly which files that is.

# Plans

- [x] [passes.md](passes.md) -> the forms a cleanup pass takes, their manuals and the prompt that starts a run
- [x] [ledger.md](ledger.md) -> the record of which slices are settled, and the commands that read and write it
- [x] [lint.md](lint.md) -> the mechanical check of one slice

# Cursor

The open thread of [lint.md](lint.md) is next.

# Open threads

No open threads yet.
