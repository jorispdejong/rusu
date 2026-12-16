# Utils

## What & why

Both sites name the same addresses. The website links to the docs and the docs link back. An address typed into each site is corrected in one and stays wrong in the other. This plan holds `packages/utils`, what both sites know and do not show. What both sites show is held by [ui.md](ui.md).

## Approach

`packages/utils` is the package `@rusu/utils`. It holds plain TypeScript with no dependency, and each file is one entry in its `exports`.

`site-links.ts` holds the address of the website, `https://rusu.app`, of the docs, `https://docs.rusu.app`, and of the repository on GitHub. `absoluteUrl` joins the address of a site and a path into a full address. The path `/` gives the address of the site itself, without a slash at its end.

`install.ts` holds the prompt a person gives their agent, "Read docs.rusu.app/for-agents and add Rusu to my project", exactly as a person uses it.

`agent-requests.ts` holds what marks a request as that of an agent, in the form the rewrites of Next.js read. The setup of both sites reads it. What counts, and why, is held by [markdown.md](../docs/for-agents/markdown.md).

## Steps

- [x] Hold the addresses and the prompt.

## Open threads

No open threads yet.
