# Intent

## What & why

The user designs a system by seeing it drawn. A system that is in progress or only an idea has no place in an explanation of Rusu, and the public face of the docs is cluttered by it. Drawn outside the docs, it lacks everything the docs have for drawing clearly. This plan holds the part of the docs where the user designs such a system. A system that is part of Rusu is held by [for-humans/](../for-humans/README.md).

## Approach

The pages of Ideas are under `/ideas`, from `apps/docs/content/90-ideas/`. Each design is a page of its own, or a folder of pages. The part has no top page, because the user wants no overview in it. So the part starts at its first design, and the address `/ideas` names no page.

- **The part has no visible section in the header, and a link that shows on hover.** The user said "This will hide the page from the public well enough. We're not hiding the work-in-progress contents anyway. It's just not to clutter the docs public-facing website." Later the user said "I want to make it easier for me to go to that part of the docs without having to go to a specific path". So from the width `lg` up the header holds a link to Ideas that is invisible until it is hovered or focused, and shows while a page of the part is open. Its pages have a row of tabs, as the pages of For humans do. The link is held by [header.md](../site/shell/header.md), and the tabs by [navigation.md](../site/shell/navigation.md).
- **A design uses the machinery of For humans.** Each page is a visual page, as [visual-page.md](../site/visual-page.md) holds. Its figures are built from [figure-kit/](../site/figure-kit/README.md) and live in `src/visual/pages/ideas/`, in the folder of the design.
- **A design can move to For humans.** The user said "maybe it will later be easy to copy it directly into for-humans". So the figures of a design stand together in one folder, and its content in one file or folder. They move together, and the entry in `src/visual/registry.ts` takes the new address.
- **A page says how far its design is.** A reader who reaches it by its address never takes it for a part of Rusu.
- **A figure is designed directly in its code and never in Paper,** as a figure of For humans is.
- **A design that has a project of its own is held there.** This folder then holds only what its figures show, so the design stands in one place.

# Plans

- [~] [orchestration.md](orchestration.md) -> the drawings of Orchestration, one layer on top of several projects, through which the user reaches all of them

# Cursor

The figures named in the steps of [orchestration.md](orchestration.md) wait for the user's review.

# Open threads

No open threads yet.
