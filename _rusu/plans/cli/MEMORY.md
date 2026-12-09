# Memory

## The release workflow clones with git and not with the checkout action

Each build job of the release workflow runs `git clone` at the tag. **Why:** this repository uses SHA-256, and `actions/checkout@v4` fails on a commit id of 64 characters with `couldn't find remote ref`. **Mistake it prevents:** replacing the clone step with `actions/checkout`, because that is the usual first step of a workflow.
