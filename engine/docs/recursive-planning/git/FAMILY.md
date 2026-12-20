# Merging child branches into their parent

A large concern can be split over several agents. Each works a part on a child branch cut from one parent branch, in a clone of its own. This manual brings the children back into the parent. It runs only when the user asks for it, so the user is there throughout and waits on it. Every question of this manual is asked of the user directly, and the two cases of asking in `AGENTS.md` do not apply. Each single merge in it follows [MERGE.md](MERGE.md).

The remote is the only link between the clones. A clone's copy of a branch is only as fresh as its last fetch, so a branch in one clone never shows the work done in another. A child pushes its branch, the parent is pulled fresh before every merge, and the merged parent is pushed back. One clone's local branch is never merged into another clone's tree directly.

## 1. Find the branches and confirm them

Establish which branches are involved and put that to the user before touching anything.

Ask the user which clones hold the children when it is not known. For each clone, read the branch it has checked out and whether its tree is clean. Read a child's tip only in the clone that owns it. Then compare each child with the parent, in the child's own clone.

```
git -C <clone> branch --show-current                              the child this clone owns
git -C <clone> status --porcelain                                 is the tree clean
git -C <clone> merge-base --is-ancestor <parent> <child>          is the child cut from the parent's history
git -C <clone> rev-list --left-right --count <parent>...<child>   behind and ahead
git -C <clone> log --oneline <parent>..<child>                    what the child carries
git -C <clone> rev-parse <parent>                                 this clone's parent commit, compared across clones
```

Report what git says, not what the branch names suggest. Name anything unexpected: a child already merged, a child not cut from the parent, a child with no commits of its own, or clones that disagree on where the parent points.

Present the parent, each child with its clone and how far ahead it is, anything skipped, and the order of merging, smallest first. Then wait for the user to confirm it.

## 2. Confirm before changing the remote

Everything so far only reads. The next step pushes to the remote and merges branches, which every clone sees. That gets its own confirmation. State these.

- **What will change.** Which child branches are pushed, that the parent is pushed after each merge, and that nothing is squashed or rebased.
- **What is assumed.** Every child is a finished part and not work in progress. A clean tree does not prove this, so the user affirms it.

Offer these choices.

- **Full run.** Proceed through every child with pushes.
- **Rehearse one child without pushing.** Merge the first child and resolve its conflicts locally, then stop before the push. `git merge --abort` undoes it.
- **Cancel.**

Change nothing until the user picks. After a full run is chosen, proceed without further check-ins.

## 3. Merge each child up into the parent

Take one child at a time, in the confirmed order, in that child's own clone.

1. **Push the child.** `git push origin <child>`
2. **Check out the parent and pull it fresh.** `git checkout <parent> && git pull origin <parent>`. This brings in the previous child's merge.
3. **Merge the child into the parent** with `git merge <child>`.
4. **Resolve the conflicts** as [MERGE.md](MERGE.md) describes, and commit the resolution.
5. **Push the parent.** `git push origin <parent>`

Finish each child before starting the next. Each child then merges against a settled parent. The checks and the stamps wait for step 4.

## 4. Check the parent once, then merge it down

In one clone, check out the parent and pull it fresh. Then run the steps under After the merge in [MERGE.md](MERGE.md).

Then merge the parent down into each child that is still being worked. In that child's clone, run `git fetch`, `git checkout <child>`, `git merge origin/<parent>` and `git push origin <child>`.

A child left behind keeps building on a parent that has moved, and meets the same conflicts again at the next merge. A finished child that will not be worked again does not need the merge down.

## When to stop

- **Two children made changes that cannot both hold.** Abort that merge as [MERGE.md](MERGE.md) describes, and put its question to the user directly. Children already merged stay merged. Do not merge the remaining children around the one that waits.
- **A branch is not as confirmed.** A child is not cut from the parent, or carries commits nobody expected. Run `git merge --abort` when a merge is open, and tell the user what you found.

## When you are done

Every child is reachable from the parent through a merge commit. Every child still being worked has the parent merged into it. Every branch is pushed. The parent's plans are true with every child's change in place, its checks pass, and no drift remains.
