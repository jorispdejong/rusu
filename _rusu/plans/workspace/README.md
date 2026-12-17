# Intent

## What & why

The website and the docs are two sites that share a brand, a header, a toolchain and a handful of facts, such as the address of the docs. A setting or a value that lives in both comes apart at the next edit to one of them. A site that carries its own copy of the brand drifts from the brand.

## Approach

The JavaScript side of the repository is one Bun workspace, run through Turborepo. The apps live in `apps/` and the packages in `packages/`. Every shared thing has one home in a package, and an app holds only what is its own.

A package is its TypeScript source, with no build step. An app compiles the packages it imports. So a change to a package shows in an app at once, and a package needs no output folder that can go stale.

The packages build on each other in one direction. `packages/brand` holds the brand as files and is held by [brand/](../brand/README.md). `packages/config` holds the toolchain. `packages/ui` takes the brand and gives the apps a theme, the fonts, the shared components and the shared motion. `packages/utils` holds facts the apps share and do not show. The apps are held by [website/](../website/README.md) and [docs/](../docs/README.md).

How an agent works in the workspace is stated in the convention [workspace.md](../../conventions/workspace.md).

# Plans

- [x] [setup.md](setup.md) -> the root of the workspace, its tasks, and the TypeScript, ESLint, PostCSS and Prettier setup every package shares
- [x] [ui.md](ui.md) -> the theme over the brand tokens, the fonts, the components and the motion both sites show
- [x] [moving-mark.md](moving-mark.md) -> the canvas and the drawing behind the moving mark of each site
- [x] [not-found.md](not-found.md) -> the page both sites show at an address they do not have, and the text an agent gets there
- [x] [utils.md](utils.md) -> the addresses and the prompt both sites name, and the requests that come from an agent
- [~] [hosting.md](hosting.md) -> where both sites run and how a change gets online

# Cursor

No step of the workspace is open.

# Open threads

No open threads yet.
