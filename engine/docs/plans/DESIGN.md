# Design

This document is for a person who maintains the recursive planning system. It gives the reasoning behind the system's shape and the inner workings of its tooling. It states no rule and no format an agent follows. Those belong to the manuals, and this document links to the manual that owns each one.

## The problem

An agent starts every session with no context. What it reads in its first minutes decides the quality of its work. So the system is a way of storing what an agent needs, in a shape that lets it find the right part quickly and trust what it finds.

## Why the system has this shape

**A tree of concerns.** An agent can hold one concern well. A tree lets it read downward along the READMEs and stop at the one it needs. The tree mirrors the code, so a well-carved plan pushes the code towards the same joints.

**The timeless present.** A plan that narrates its own history makes every reader separate what is true now from what once was. A plan that states only what is true can be trusted on a cold read. History lives in git.

**One manual with every rule, and linked manuals for depth.** An agent follows a rule it has read. A rule that sits only in a linked manual is missed whenever the agent judges that manual irrelevant. So [INSTRUCTIONS.md](INSTRUCTIONS.md) states every rule at least once, and a linked manual adds only procedure, format and edge cases. A topic stays in full in the agent manual when every plan needs it. It is a rule with a link when missing it does silent or irreversible damage. It is a link alone when it is rare and its trigger is visible in the folder.

**Questions on a whiteboard.** A decision that belongs to the user must not depend on the user being present. Writing it into a file makes it wait without stopping the rest of the work, and makes the answer part of the plan's state.

**Staleness is detected, correctness is judged.** Nothing mechanical can tell whether a plan is right. Git can tell with certainty whether a file changed since a plan was last checked against it. So the tooling does only the certain part and hands every judgement to an agent.

**Coverage per file.** A file is the smallest thing git reports on cheaply. This makes a flag only as precise as the code is modular, which is a pressure the system wants.

**One tree, one boundary, one report.** A single root gives every agent the same starting file, and no command takes a root. Areas that could be separate roots are child folders.

**The drift report is not ignored by git.** Drift is meant to be resolved where it appears. When it cannot be, the report is committed, so another clone can resolve it.

**Two kinds of plan in one tree.** A plan that describes code and a plan that is the work itself share every rule except how they are verified. Keeping them in one tree lets a concern move from research to code without changing place.

## The tooling

The tooling is a Python project in `_rusu/engine/scripts/` with no runtime dependency. [SYNC.md](SYNC.md) is the reference for its commands and its hooks.

Each module holds one concern: git access, path resolution, the plan tree's files, the history reads, the window of commits per stamp, the detector, the layout of the drift file, and each command.

`coverage.json`, `boundary.json` and `DRIFT.md` are written to a temporary file beside the target and moved into place, so a crash leaves the old file whole. They are written with line feeds on every platform.

The tests build a throwaway git repository for each case, so the scripts run real git calls.

### The hooks

The post-commit hook is detached, with its input and output closed. The commit returns at once and the scan can never hold it open or fail it. When the default `uv` cache folder cannot be written or found, the hook points `uv` at a cache under the temporary folder. Otherwise a sandboxed commit would fail silently and leave a stale report in place.

The pre-commit hook records the whole index on entry. On exit it builds the index it was entitled to produce, which is the entry index with only the rewritten files swapped in. A real index that differs from it aborts the commit. Only rewritten files are re-staged, because re-adding the whole staged set would bring back a path another process had unstaged. Only regular files that exist on disk are handed to a rule. One temporary folder, one `git hash-object` call and one `awk` pass serve every staged file.

A commit that names its paths shows the hook a temporary index built from `HEAD` and those paths. So the hook sees exactly the files of that commit.

### Constraints the code obeys

The code states none of these, because code holds no comments. A change to the tooling keeps each of them.

- **Git discovery drops `GIT_DIR` and `GIT_WORK_TREE`.** A hook exports them. With them set, git reports the current directory as the repository root.
- **Git is called in batches.** Starting a process is the dominant cost on Windows. Paths are passed in chunks that fit the command length limit, and the history is read in a fixed number of calls however many stamps exist.
- **One history read serves every stamp.** The common ancestor of all stamped commits bounds one log read. A commit belongs to a stamp's window when it is not reachable from that stamp. Reachability comes from one read of the commit graph over the same range.
- **A stamp that names no commit is dropped before the common ancestor is computed.** One unknown commit would fail that computation for all of them.
- **A stamp that is not an ancestor of `HEAD` gets a history read of its own.**
- **Commits per path are read with rename detection off.** A rename then shows as a delete and an add, so each path gets exactly the commits that touched that name.
- **The rename trail is read with rename detection on, and only for a removed file.** A rename made outside the stamp's window belongs to an earlier life of the path and stays out.
- **Existence at `HEAD` is checked first.** A covered file that is gone is removed, never changed.
- **Each plan is judged against its own stamp.** Two plans covering one file reconcile at different times.
- **An excluded file is skipped and keeps its stamp.**
- **The commit shown for an uncovered file is the oldest one that touched its path.**
- **A path argument is tried against the current directory and against the repository root.** When both exist as different files, the command refuses. A path that exists nowhere is read against the root, unless only the other reading lands inside the repository. That case is how a deleted plan named from `_rusu/engine/scripts/` resolves.
- **An add is all or nothing.** Every refusal happens before anything is written.
- **An installed hook is recognized by a marker line.** The installer replaces a hook that carries it and refuses one that does not.

## What sits outside the core

The system lives in the `_rusu/` folder at the repository root, and everything else there belongs to the project. Inside a plan folder an underscore prefix marks a folder that is not a plan. The values of one project live in [PROJECT.md](../../../conventions/PROJECT.md) and in `_rusu/project.toml`, so every other file is the same in every project.
