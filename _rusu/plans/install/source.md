# The source

## What & why

An install, a check and an upgrade all read the source, which is the git repository Rusu is distributed from. Each one needs its versions, a copy of it at a version, and the engine inside that copy. The engine sits in other places in the source than in a project. Git called from inside a hook inherits the repository of the hook, and then reads the project instead of the source.

What a version is belongs to [versions.md](versions.md). What an install and an upgrade do with a copy of the source belongs to [first-install.md](first-install.md) and [upgrade.md](upgrade.md).

## Approach

### Reaching the source

The versions of the source come from one listing of its tags. A source without a version tag is refused.

A copy of the source is a clone into a folder of its own. A clone at one version takes only the commit of its tag. A clone that serves several versions takes the whole history and checks each version out in turn. A clone keeps the line endings of the source.

Every call to git drops `GIT_DIR` and `GIT_WORK_TREE` from its environment, because a git hook exports them.

### The engine in the source

The binary knows where each part of the engine sits in the source and where it lands in a project.

| Part              | In the source      | In a project      |
| ----------------- | ------------------ | ----------------- |
| The manuals       | `engine/docs/`     | `_rusu/docs/`     |
| The scripts       | `engine/scripts/`  | `_rusu/_scripts/` |
| The root files    | `engine/root/`     | the project root  |
| The prompts       | `library/prompts/` | `_rusu/prompts/`  |
| The starter files | `starter-files/`   | `_rusu/`          |
| The setup         | `setup/`           | `_rusu/.init/`    |

The manuals and the scripts are the engine folders, and they belong to the engine alone. A version of the source without the manuals holds no engine and is refused. A version whose tooling is in the binary holds no scripts folder. A binary whose version moves an engine folder also keeps the place of that folder in the versions before it. The runbook `_rusu/docs/SET_UP_THIS_PROJECT.md` sits inside an engine folder and still belongs to the project.

Laying a version out copies its engine folders and its root files into a folder, laid out as the root of a project.

## Steps

- [x] The listing of versions, the clone and the git environment
- [x] The places of the engine in the source and in a project
