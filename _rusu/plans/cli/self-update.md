# Self-update

## What & why

The binary on a machine stays at the release it was installed from, while newer releases appear. A binary older than a version of Rusu refuses to install that version in a project and to upgrade a project to it. Replacing a program while it runs can leave a machine with no working binary.

Bringing a project to a newer version of Rusu is a different thing and belongs to [install/upgrade.md](../install/upgrade.md).

## Approach

`rusu self update` lists the version tags of the Rusu repository and takes the newest. When the binary is already that version, it says so and changes nothing.

Otherwise it downloads the archive of the machine and `checksums.txt` from the release of that version, into a temporary folder of its own. It verifies the archive against its line in `checksums.txt` and unpacks it. Then it puts the new binary in the place of the running one.

A failure at any point leaves the installed binary as it was. This holds for a missing release file, a checksum that differs, an archive without the binary and a replacement that fails halfway.

### Replacing a running binary

Windows refuses to overwrite a program that is running and allows renaming it. So the new binary is copied beside the old one. The old one is renamed aside, the new one takes its name, and the old one is removed. Where the removal is refused, the leftover is removed at the start of the next update.

### What it relies on

The binary downloads with `curl` and unpacks with `tar`, which Windows, macOS and Linux all carry. It computes SHA-256 itself. Both tools run inside the temporary folder with file names only, because a `tar` from a POSIX layer on Windows misreads a path that starts with a drive letter.

The address of the Rusu repository is a constant of the binary.

## Open threads

- A binary built from source reports the version `0.0.0`, so an update replaces it with the newest release.
