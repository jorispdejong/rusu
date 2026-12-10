# Memory

## The release workflow clones with git and not with the checkout action

Each build job of the release workflow runs `git clone` at the tag. **Why:** this repository uses SHA-256, and `actions/checkout@v4` fails on a commit id of 64 characters with `couldn't find remote ref`. **Mistake it prevents:** replacing the clone step with `actions/checkout`, because that is the usual first step of a workflow.

## The release installs no system package

The Linux arm64 build links with `rust-lld`, which the Rust toolchain ships. **Why:** the job once installed a cross compiler with `apt-get`, and a new runner image stopped offering the package, which failed the whole release and left the version without one. **Mistake it prevents:** adding an `apt-get install` step to a build job because a tool is missing.
