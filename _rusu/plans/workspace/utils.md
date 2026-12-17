# Utils

## What & why

Both sites name the same addresses. The website links to the docs and the docs link back. An address typed into each site is corrected in one and stays wrong in the other. This plan holds `packages/utils`, what both sites know and do not show. What both sites show is held by [ui.md](ui.md).

## Approach

`packages/utils` is the package `@rusu/utils`. It holds plain TypeScript that needs no other package to run, and each file is one entry in its `exports`.

`site-links.ts` holds the address of the website, `https://rusu.app`, of the docs, `https://docs.rusu.app`, and of the repository on GitHub. It also holds the address of the files of the newest release and the names of the two install scripts among them. `absoluteUrl` joins the address of a site and a path into a full address. The path `/` gives the address of the site itself, without a slash at its end.

`install.ts` holds the prompt a person gives their agent, "Read docs.rusu.app/for-agents and add Rusu to my project", exactly as a person uses it.

`agent-requests.ts` holds what marks a request as that of an agent, in the form the rewrites of Next.js read. The setup of both sites reads it. What counts, and why, is held by [markdown.md](../docs/for-agents/markdown.md).

`security-headers.ts` holds the security headers both sites send with every answer. They forbid another site to show a page in a frame, forbid the browser to guess the type of a file, send only the address of the site along with a link that leaves it, and switch off the camera, the microphone and the location. A content security policy lets a page load only what the site itself serves. It allows inline scripts, because Next.js writes them into every built page and a page built ahead of time cannot mark them as safe one by one. The policy is left out in development, where Next.js needs more than it allows. No header forces HTTPS, because browsers force it on every `.app` address.

`page-caching.ts` asks every cache to check a page with the site before each use. The files under `/_next/` are left out, since their names change with their content and they are kept for a year. Next.js would let a shared cache keep a page for a year. After a deploy, such a page asks for scripts that no longer exist.

## Steps

- [x] Hold the addresses and the prompt.
- [x] Hold the security headers and the caching of pages.

## Open threads

No open threads yet.
