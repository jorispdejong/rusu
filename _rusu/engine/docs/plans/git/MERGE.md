# Merging

An agent merges a branch when [PROJECT.md](../../../../conventions/PROJECT.md) gives agents the merge, or when the user asks for one.

Each branch left its plans true for its own change. After the merge, the plans are true with both changes in place. You have what you need to get there, because the plans on both sides say what each change is for.

## Every merge

- **Merge with `git merge`.** It makes a merge commit, which keeps every commit of both sides and every stamp on them. Never squash and never rebase.
- **Stamp again at the end.** An edit made while resolving a conflict is newer than the stamps of both sides. So the plans you touched are stamped again as the final commit.

## Resolving a conflict

Read both sides of the conflict. Read the What & why and the Approach of the plans around it. Then write the file as it should read with both changes in place.

- **`coverage.json`, `DRIFT.md`, `boundary.json` and `cleanup.json`.** These are generated. Take either side to finish the merge, then let the script write the file again. For `coverage.json`, read each plan in it against the merged code and run `add_to_coverage` for that plan.
- **The Plans list.** Keep the marker each side set. When both sides changed the marker of the same child, read the child and set the marker from what it says, as [MARKERS.md](../drift/MARKERS.md) explains.
- **The cursor.** Write it new from the merged Plans list. Two cursors pasted together point nowhere.
- **`MEMORY.md`.** Keep the entries of both sides. Drop one that is an exact copy of another, and one the other side's change made false. Add no entry about the merge.
- **The Approach, a plan `.md` file, and code.** Write them so both changes hold. One side added a retry to the upload and the other added a size limit. The merged Approach describes an upload with a retry and a size limit, and the merged code does both. The result may read like neither side.

## When both changes cannot hold

One side made uploads resumable by keeping chunks on the server. The other made the browser upload straight to storage, with no server in between. No upload does both. Choosing between them is the user's decision.

1. Run `git merge --abort`. Both branches are as they were.
2. On the branch you were merging into, write the question into the `QUESTIONS.md` beside the plan. State what each side does and why, from its plan. Recommend neither.
3. Set the plan's line to `[!]` and carry the marker up.
4. Tell the user the merge waits on the answer.

Only a real contradiction is handled this way. When you are merely unsure how the two sides fit, read more of the plans.

## After the merge

1. Run the checks for the areas the merge touched, as [PROJECT.md](../../../../conventions/PROJECT.md) names them.
2. Run `uv run run_coverage --verbose` from `_rusu/engine/scripts/`. Clear the drift it reports, following [CODE.md](../drift/CODE.md).
3. Commit what you changed, by named path.
4. Stamp the plans you touched as the final commit, as [CLOSE_OUT.md](../CLOSE_OUT.md) describes.
5. Push, when `PROJECT.md` says the project pushes.

Merging several child branches into one parent branch, each from its own clone, follows [FAMILY.md](FAMILY.md).
