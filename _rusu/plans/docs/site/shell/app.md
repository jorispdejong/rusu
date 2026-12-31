# App

## What & why

The header and the way through the docs have to be the same on every page. Agents ask for pages at addresses that are no page of the app. Anyone can mistype an address. This plan holds the setup of the app, the place of each part of the shell in it and how its server answers an address. What a crawler and a shared link read is held by [metadata.md](metadata.md).

## Approach

### The setup

The app takes its TypeScript, ESLint and PostCSS setup from `@rusu/config`. Its stylesheet imports Tailwind, and the theme and the motion of `@rusu/ui`. The app compiles the workspace packages it imports. The image optimiser of Next.js is off, since no page needs it. The response header in which Next.js names itself is off too. The app shares its security headers and the caching of its pages with the website, as [utils.md](../../../workspace/utils.md) holds. In development it listens on port 3001.

### The layout

The root layout sets the language to English and loads the fonts of `@rusu/ui`. In the head it runs the theme script of `@rusu/ui` and its watch for failed scripts. It renders the [header](header.md) above the page. Every page of a part stands in a row beside the [tree of pages](navigation.md). The row is at most 1440 pixels wide. On a page that has [tabs](navigation.md), they stand between the header and the row.

### The addresses

- The address of a page with `.md` added, `/index.md` and `/llms.txt` are rewritten to the route of [markdown.md](../../for-agents/markdown.md). That route stands at the internal path `/raw`.
- The plain address of a page is rewritten to the same route when an agent asks for it, as [markdown.md](../../for-agents/markdown.md) states. This rewrite runs before the built pages are looked up. It leaves out every address under `/raw` and `/_next`, and every address with a dot in it, such as `/sitemap.xml`.
- An address that names no page gets the answer that [not-found.md](../../../workspace/not-found.md) holds. The server keeps that answer in memory only, because `isrFlushToDisk` is off.

## Steps

- [x] Stand up the app with its layout and the rewrites.

## Open threads

No open threads yet.
