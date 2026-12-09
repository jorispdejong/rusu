# Reaching a machine

Part of [the cli](README.md).

## Scope

How the binary arrives on every machine that works on a project, at the version the project records. Building and publishing the binary belongs to [release.md](release.md).

The binary lives outside the repository, so a fresh clone and a cloud sandbox start without it. The git hooks call it, so a machine without it cannot commit. One machine works on projects that record different versions.

## What exists

To be filled in.

## What is missing

A way to fetch the binary of one version from its release and to check it against the checksums. A moment at which a machine that lacks the binary fetches it, with no person or agent having to remember.

## Approach

TBD.

## Steps

No steps yet.

## Open threads

- Whether a machine keeps one binary per project, or a cache of versions behind a launcher that reads the record.
- Whether the session-start hook fetches a missing binary.
