# Git rules

## What & why

Several agents share one working tree and one history. A stamp points at a commit, so history that is rewritten turns every stamp on it into drift. A plain commit carries what another agent staged. A restore reverts uncommitted edits, whoever made them. Every other choice about git differs per project.

The git hook of the engine belongs to [hooks.md](hooks.md).

## Approach

The git rules fall into these parts.

### What recursive planning needs from git

These rules hold in every project. The agent manual states them.

- **The stamp is the last commit.** A stamp records the state at `HEAD`, so a file is committed before it is stamped.
- **History is kept.** Nothing is squashed, rebased or force-pushed, because a stamp that points at a replaced commit reads as drift. A branch is merged with a merge commit.
- **A commit names its paths.** The index is shared, so a plain commit carries every staged path, including another agent's.
- **The working tree is never restored.** A restore reverts uncommitted edits, whoever made them.

Two changes can touch one concern without a conflict in the code. They then conflict in its plan, and that conflict is a signal. Whoever merges resolves it by rewriting the plan to state what is true with both changes in place.

### What a project chooses

These choices belong to one project. Its project manual holds them, and the engine manuals name none of them. They are the base branch, the protected branches, whether work uses task branches, who opens a branch, who merges, the remote and when work is pushed, and whether work is split over a family of branches. Any flow fits when it keeps what recursive planning needs from git. Committing straight on the base branch fits, and so does a family of branches.

### The manuals

- `git/WORKFLOW.md` holds the reasoning behind the rules, the trap of a staged path that outlives its commit, example flows a project can choose, and the hook of Rusu in a clone. The installation of that hook belongs to [hooks.md](hooks.md). The setup of a clone is the runbook of the project, which [project-md.md](../../project-instructions/project-md.md) holds. When the project gets a hook of its own, or a clone needs push access to a remote, the manual says to update the runbook too.
- `git/MERGE.md` serves any single merge. The agent manual sends an agent to it before one. Who merges is the project's choice. The manual states what holds for every merge, how each kind of file is resolved, and what follows the merge. Generated files are regenerated. The questions of both sides are kept, as the manual of the user who is away holds for any merge. Plans and code are rewritten to state what is true now. When the two changes cannot both hold, the merge is aborted. The question is then raised on the branch the merge was going into.
- `git/FAMILY.md` merges several child branches into their parent. It runs only when the user asks. The user is there throughout, so every question in it, a contradiction between two children included, is asked in the chat. Each merge in it follows the merge manual.

The manuals explain a rule with a worked example, such as a retry and a size limit added to one upload.
