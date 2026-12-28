# Intent

## What & why

The user designs a system by seeing it drawn. Some of these systems are in progress or only an idea. Such a system has no place in an explanation of Rusu, and it clutters the public face of the docs. Drawn outside the docs, it lacks everything the docs have for drawing clearly. This plan holds the part of the docs where the user designs such a system. A system that is part of Rusu is held by [for-humans/](../for-humans/README.md).

## Approach

The pages of Ideas are under `/ideas`, from `apps/docs/content/90-ideas/`. Each design is a page of its own, or a folder of pages. The part starts at its first design, and the address `/ideas` names no page.

- **The header links to the part, and the link shows only on hover.** This keeps the public face of the docs uncluttered and gives the user a way in. The pages themselves are public. How the link looks and moves is held by [header.md](../site/shell/header.md), and the tabs of the part by [navigation.md](../site/shell/navigation.md).
- **A design uses the machinery of For humans.** Each page is a visual page, as [visual-page.md](../site/visual-page.md) holds. Its figures are built from [figure-kit/](../site/figure-kit/README.md). A figure is designed directly in its code, as [for-humans/](../for-humans/README.md) holds.
- **A design can move to For humans.** The figures of a design stand together in one folder, and its content in one file or folder. They move together, and their entry in the registry of [visual-page.md](../site/visual-page.md) takes the new address.
- **A page says how far its design is.** So a reader who reaches it by its address knows that it is no part of Rusu.
- **A design that has a project of its own is held there.** This folder then holds only what its figures show, so the design stands in one place.

# Plans

- [!] [orchestration.md](orchestration.md) -> the drawings of Orchestration, one layer on top of several projects, through which the user reaches all of them. Awaiting answer to q-1dfe

# Cursor

The answer to q-1dfe decides what happens to the pages of [orchestration.md](orchestration.md). The review of their figures waits for it.

# Open threads

- q-f19d asks whether [orchestration.md](orchestration.md) splits into one plan per page. It matters only when the pages stay.
