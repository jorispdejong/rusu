# Upgrade

Part of [install](README.md).

## Scope

Bringing a project from the version it records to a newer one: the two diffs, the two situations, the merge an agent makes, and the new record. Finding out that a newer version exists belongs to [versions.md](versions.md).

A project may edit its copy of the engine. An upgrade that overwrites the copy destroys those edits. The manuals of the engine depend on each other, so an edit in one file can bear on a file that neither side touched.

## What exists

To be filled in.

## What is missing

The command that produces the two diffs. The command that overwrites an untouched copy. The upgrade report an agent merges from. The write of the new record.

## Approach

### The two diffs

Both diffs start at the old version, which is the source at the version the project records.

- **The source's diff** runs from the old version to the new version of the source.
- **The project's diff** runs from the old version to the engine files in the project.

Both name a file in one way, so a file reads the same on either side.

### The two situations

- **Untouched.** The project's diff is empty. Every engine file is overwritten with the new version, and no agent is needed.
- **Edited.** The project's diff holds any change, even in one file. No file is overwritten. An agent assesses both diffs whole and merges.

### The merge

The agent works from an upgrade report, `UPGRADE.md`. The report sends it to the manual on how to write instructions first, because a merged engine is a set of instructions. The report states the world of an upgrade and holds the two diffs of this one.

These hold for a merge.

- The best possible engine comes first.
- A clear preference of the user is kept. Its intent is kept and not its text. The source wins only where the edit would break something the new version relies on.
- An edit lands everywhere it reaches.
- The merged text keeps no trace of the merge.

An edit merges easily when the edit and the change of the source can both hold in the merged engine. The agent makes such a merge without asking.

When an edit does not merge easily, the agent asks the user one question through the question tool. The report holds its words, and the agent copies them unchanged.

- **Header:** `Rusu upgrade`
- **Question:** This project's copy of Rusu has local changes that conflict with the new version. How should the conflicts be resolved?
- **Resolve automatically:** Local changes are kept wherever the new version allows. A summary of what was kept and what was replaced follows.
- **Review each conflict:** Each conflict is shown with both versions, and you choose which one to keep.

A free-text answer is the agent's to interpret. The question is asked again at every upgrade that needs it.

### The record

A finished upgrade writes the new version into the record. The commit that changes the record is the point at which the project was upgraded, so git tells what the project carried at that point from what it edited after.

## Steps

No steps yet.

## Open threads

- How an interrupted upgrade is picked up. Building the merged engine beside the live one, and swapping it in at the end, keeps the live engine whole.
- The hook files at the root hold a project's own keys beside the engine's entries. Compared whole they always differ.
- Where the two diffs are held while an agent merges.
- How a convention that started from a library template learns that its template changed.
- What a project is told when a new version asks something of its own files.
