# Release

## What & why

A machine receives the binary ready-made and never builds it. So every version needs one binary per system and chip, at an address a script can work out from the version alone. A release made by hand differs from the one before it.

How a binary gets from the release onto a machine belongs to [reaching-a-machine.md](reaching-a-machine.md).

## Approach

Pushing a version tag starts the workflow. A tag that is no version starts nothing.

Each build job clones the repository at the tag with git itself. The job that publishes clones it the same way, only for the install scripts, and names the repository to the release command.

A tag is a version. GitHub refuses to move or delete a pushed version tag, and it locks the files and the tag of a published release. The workflow only creates a release, so a run for a tag that already holds one fails. A release that fails is fixed under a new version number.

The workflow builds the binary for Windows, macOS and Linux, each on x86-64 and on arm64. The Linux builds link statically against musl, so one file runs on any distribution. The arm64 one is built on an x86-64 runner and linked with the linker the Rust toolchain ships, so the job installs no package. The version of the tag reaches the build as `RUSU_VERSION`, which [command.md](command.md) explains.

The tests run on one target per operating system before its build. A failing test or build stops the whole release.

The check workflow runs at every push to `main` and on every pull request, where it checks the pull request merged into `main`. On Windows, macOS and Linux it checks the format, runs `clippy` with every warning an error, and runs the same tests. On Linux it also runs the type check, the lint, the tests and the build of the [workspace](../workspace/README.md). A failed check does not stop the ones after it, so one run shows every failure. No check is required for a push to `main`, because a required check would refuse every direct push.

The code of an outside contributor runs only after the user approves the run. Each action of another repository is named by its commit, because a tag can be moved to other code. The commits are those of `setup-bun` v2.2.0, `upload-artifact` v4.6.2 and `download-artifact` v4.3.0. Only the job that publishes a release can write to the repository. A version tag is pushed only on a commit whose check passed, because a number is spent the moment its tag is pushed.

Each binary is packed with `LICENSE`, `NOTICE`, `INSTALLED-FILES.md` and `LOGO.md` into `rusu_<os>_<arch>.tar.gz`, so whoever passes the archive on passes the terms on. The archive is named with `darwin`, `linux` or `windows` as the system and `amd64` or `arm64` as the chip. The name carries no version, so the address of a file differs between releases only in the tag.

A `checksums.txt` lists the SHA-256 of every archive. The release is published on the tag with the archives, the checksums and the two install scripts, and its notes are generated from the commits.

## Steps

- [x] The workflow file
- [x] The check workflow
- [x] A release run on GitHub

## Open threads

- The macOS binaries are not signed.
- The pinned `upload-artifact` and `download-artifact` target Node.js 20, which GitHub deprecated. GitHub runs them on Node.js 24 instead. Whether newer versions of both work in the release workflow is unknown.
