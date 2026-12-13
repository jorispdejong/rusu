# How Rusu is installed

A project receives Rusu once, and takes each newer version after that. Both are carried out by an agent and by one binary, `rusu`. An upgrade keeps the edits a project made to its copy of the engine. This page shows how.

## Three places

Rusu lives in three places. GitHub holds the source, whose tags are the versions, and the releases, which hold one binary per platform. A machine holds one `rusu` binary, which serves every project on it. A project holds its copy of the engine and the record in `_rusu/`, beside the files that are its own.

The install script and `rusu self update` bring the binary from a release to the machine. The binary carries out `rusu init` and `rusu upgrade`. It clones one tag of the source into a folder of its own beside the project, and writes the engine copy and the record from it.

## The first install

One command, `rusu init`, runs at the top of the project's repository. It clones the newest tag into a folder of its own. It places `_rusu/docs/` whole. It writes each root file and each prompt the project lacks. A file the project already holds, such as its own `AGENTS.md`, is left as it is, and the command names it in what it prints. It writes the record last, and removes the clone.

A project with a record already holds Rusu, so the command refuses it. An install that stopped halfway has no record, so running the command again completes it.

## The record and the check

The record is `_rusu/rusu.toml`. It names the source and the version the project took. The commit that last changed the record is the point of the last upgrade. The version says which state of the source the project took, and the point says where in the project's own history that happened.

`rusu upgrade --check` compares the recorded version with the newest tag of the source, and writes nothing. A finished upgrade records the new version, and its commit becomes the new point.

## The two diffs

Both diffs start at the old version, which is the source at the version the project records. The source's diff runs from the old version to the new one. The project's diff runs from the old version to the engine files in the project now.

Each diff comes with its commits, because a diff says what changed and a commit says why. The point of the last upgrade splits the project's commits in two: the edits it already carried then, and the edits made since. The two diffs are everything an upgrade takes. The agent reads both whole before its first edit, because an edit in one manual can bear on a file that neither side touched.

## Two situations

An upgrade forks on one thing: whether the project edited its copy of the engine. When the copy is untouched, the command swaps the new version in alone, and no agent is needed. When any file was edited, even one, the command opens a workspace, and an agent builds the merged engine there.

Both ways end in the same step. The command swaps a whole engine in and then writes the record. The agent commits the two together.

## The workspace of an upgrade

The workspace is `_rusu/.upgrade/`, and git ignores it. `UPGRADE.md` is the report the agent works from. The old version, the new version and the project's copy stand there whole, beside the two diffs and their commits. The agent builds the merged engine in `merged/`, which starts as a copy of the new version.

The live engine stays whole until `rusu upgrade --finish` swaps the merged engine in, writes the record and removes the workspace. A session that ends mid-merge leaves the workspace in place, and the next session goes on from `merged/`. `rusu upgrade --abort` removes the workspace instead, and leaves the project as it is.

## The merge

The agent merges inside walls that always hold. The best possible engine comes first. A clear preference of the user is kept, by its intent. An edit lands everywhere it reaches. The merged text keeps no trace of the merge.

An edit that holds beside the change of the source merges easily, and the agent makes that merge alone. An edit the agent cannot place is a conflict. The agent then asks the user one fixed question, word for word: resolve the conflicts automatically, or review each one.

Once the merge is done and committed, the project runs on the new version, and the next session reads it cold, as every session reads `_rusu/`. That closes the loop this section began with, [the loop over sessions](/inside#the-loop-over-sessions), and it closes Inside Rusu. The main pages say how to [install Rusu](/install) in a project of your own.
