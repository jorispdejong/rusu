# Memory

## The source never enters a project's repository

A project reaches the source by listing its tags or by cloning it into a folder of its own, beside the project. The source is never a remote, a submodule or a subtree of a project, and none of its commits is fetched into a project's repository. **Why:** this repository uses SHA-256, and a project may use SHA-1 or SHA-256. Git refuses a fetch between two repositories of different hash formats with `mismatched algorithms`, while a tag listing and a separate clone work in every mix. **Mistake it prevents:** fetching a version of the source into the project to diff against it, or installing Rusu as a submodule, because it looks simpler than a separate clone.
