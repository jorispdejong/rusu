# Release

## What & why

A machine receives the binary ready-made and never builds it. So every version needs one binary per system and chip, at an address a script can work out from the version alone. A release made by hand differs from the one before it.

How a binary gets from the release onto a machine belongs to [reaching-a-machine.md](reaching-a-machine.md).

## Approach

Pushing a version tag starts the workflow. A tag that is no version starts nothing.

Each build job clones the repository at the tag with git itself. The job that publishes holds no copy of the repository and names it to the release command.

A tag is a version. GitHub refuses to move or delete a pushed version tag, and it locks the files and the tag of a published release. The workflow only creates a release, so a run for a tag that already holds one fails. A release that fails is fixed under a new version number.

The workflow builds the binary for Windows, macOS and Linux, each on x86-64 and on arm64. The Linux builds link statically against musl, so one file runs on any distribution. The arm64 one is built on an x86-64 runner and linked with the linker the Rust toolchain ships, so the job installs no package. The version of the tag reaches the build as `RUSU_VERSION`, which [command.md](command.md) explains.

The tests run on one target per operating system before its build. A failing test or build stops the whole release.

The check workflow runs the same tests on Windows, macOS and Linux at every push to `main`. It runs every test file even after one fails, so one run shows every failure. A version tag is pushed only on a commit whose check passed, because a number is spent the moment its tag is pushed.

Each binary is packed alone into `rusu_<os>_<arch>.tar.gz`, with `darwin`, `linux` or `windows` as the system and `amd64` or `arm64` as the chip. The name carries no version, so the address of a file differs between releases only in the tag.

A `checksums.txt` lists the SHA-256 of every archive. The release is published on the tag with the archives and the checksums, and its notes are generated from the commits.

## Steps

- [x] The workflow file
- [x] The check workflow
- [x] A release run on GitHub

## Open threads

- The macOS binaries are not signed.
