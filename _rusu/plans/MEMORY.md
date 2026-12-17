# Memory

## Some ways of working stay out of Rusu

Rusu holds no loop that explores several solution directions side by side, no recurring monitoring pass, no tree of knowledge records, and no tool that keeps large files in a bucket. It holds no flow that turns an issue of a tracker into a branch and a temporary plan folder, and no split of knowledge into records, beliefs and plans. No manual names any of them. A convention for an issue tracker is still a template like any other. **Why:** the user decided that they are not part of Rusu. **Mistake it prevents:** adding one of them as a part of the engine or the library, or naming one in a manual, because it looks like a gap.

## The additional permission has no "license" in its file name

The permission for the files Rusu places in a project stands in `INSTALLED-FILES.md`, and `LICENSE` holds the standard text of Apache 2.0 alone. **Why:** GitHub recognizes a license by the files named after it, and a second such file or an edited text can make it show the license as unknown. **Mistake it prevents:** renaming the file to something like `LICENSE-EXCEPTION.md`, or merging the permission into `LICENSE`.
