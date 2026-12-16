# Utils

## What & why

Both sites name the same addresses and the same install texts. The website links to the docs and the docs link back, and both show how Rusu is installed. An address typed into each site is corrected in one and stays wrong in the other. This plan holds `packages/utils`, what both sites know and do not show. What both sites show is held by [ui.md](ui.md).

## Approach

`packages/utils` is the package `@rusu/utils`. It holds plain TypeScript with no dependency, and each file is one entry in its `exports`.

`site-links.ts` holds the address of the website, `https://rusu.app`, of the docs, `https://docs.rusu.app`, and of the repository on GitHub. `absoluteUrl` joins the address of a site and a path into a full address. The path `/` gives the address of the site itself, without a slash at its end.

`install.ts` holds the texts of an install, each exactly as a person uses it. They are the prompt a person gives their agent, "Read docs.rusu.app and add Rusu to my project", the shell command that fetches and runs the install script, and the PowerShell command that does the same. The scripts they name are held by [reaching-a-machine.md](../cli/reaching-a-machine.md).

## Steps

- [x] Hold the addresses and the install texts.

## Open threads

No open threads yet.
