# Git rules

## What & why

Several agents share one working tree and one history. A stamp points at a commit, so history that is rewritten turns every stamp on it into drift. A plain commit carries what another agent staged, and a restore reverts uncommitted edits, whoever made them. Every other choice about git differs per project.

The git hook of the engine belongs to [hooks.md](hooks.md).

## Approach

The git rules fall into two parts.

### What recursive planning needs from git

These hold in every project, and the agent manual states them.

- **The stamp is the last commit.** A stamp records the state at `HEAD`, so a file is committed before it is stamped.
- **History is kept.** Nothing is squashed, rebased or force-pushed, because a stamp that points at a replaced commit reads as drift. A branch is merged with a merge commit.
- **A commit names its paths.** The index is shared, so a plain commit carries every staged path, including another agent's.
- **The working tree is never restored.** A restore reverts uncommitted edits, whoever made them.
Two changes that touch one concern conflict in its plan, where plain git shows no conflict in the code. That conflict is a signal. Whoever merges resolves it by rewriting the plan to state what is true with both changes in place.

### What a project chooses

These are choices of one project, and its project manual holds them. The engine manuals name none of them. They are the base branch, the protected branches, whether work uses task branches, who opens a branch, who merges, the remote and when work is pushed, and whether work is split over a family of branches. Any flow fits when it keeps the first part. Committing straight on the base branch fits, and so does a family of branches.

### The manuals

- `git/WORKFLOW.md` holds the reasoning behind the rules, the trap of a staged path that outlives its commit, example flows a project can choose, and the setup of a clone. A clone installs the `rusu` command when the machine lacks it, sets up its user with `rusu init`, and installs the hook of Rusu and any hooks of the project's own. The user wanted the install of the command named "somewhere else. Not as strong as in the project's README." The setup of a clone is that place, and the user has not confirmed it.
- `git/MERGE.md` serves any single merge, and the agent manual sends an agent to it before one. Who merges is the project's choice. The manual states what holds for every merge, how each kind of file is resolved, and what follows the merge. Generated files are regenerated, and plans and code are rewritten to state what is true now. When the two changes cannot both hold, the merge is aborted and the question goes to `QUESTIONS.md` on the branch the merge was going into.
- `git/FAMILY.md` merges several child branches into their parent. It runs only when the user asks. Its confirmations are asked of the user directly, and each merge in it follows the merge manual.

The manuals explain a rule with a worked example, such as a retry and a size limit added to one upload.
