# App

## What & why

The pages of the website are designed, and a design reaches nobody. A person needs a site to open. This plan holds `apps/website`, the app that serves the pages. What each page holds and how it looks is held by [pages.md](pages.md). What the site shares with the docs is held by [workspace/](../workspace/README.md).

## Approach

`apps/website` is a Next.js app with the App Router, the package `@rusu/website`. Every page is built ahead of time, since nothing on the site differs per reader. In development it listens on port 3000.

The app takes its TypeScript, ESLint and PostCSS setup from `@rusu/config`. Its stylesheet imports Tailwind and the theme of `@rusu/ui`, and holds nothing else. It compiles the packages of the workspace it imports.

### The shell

The root layout sets the language to English, loads the fonts of `@rusu/ui` and renders the header above the page. The page fills the height the header leaves.

The header is the `SiteHeader` of `@rusu/ui`. Its logo leads to the home page. Its navigation holds Install, a link inside the site, and Docs, which opens `docs.rusu.app` in a new tab. Install is marked as the current page while the install page is open.

The title of a page is its own name, followed by "Rusu". The home page carries the name of the site alone. The description of the site is the headline, "The project engine for agents".

### The routes

- `/` is the home page.
- `/install` is the install page.
- `/robots.txt` allows every crawler and names the sitemap.
- `/sitemap.xml` lists both pages under `https://rusu.app`.

A route file only sets its metadata and renders the component of its page. The code of a page lives in a folder named after the page, beside the folder of the shell.

### The pages

Each page stands as its first line. The home page holds the headline with the links Install and Docs. The install page holds its title and the prompt a person gives their agent, from `@rusu/utils`. The sections of [pages.md](pages.md) are built into these two components.

## Steps

- [x] Stand up the app with its shell, its routes and the first line of each page.
- [ ] Build the header and the footer from their designs.
- [ ] Build the home page from its design.
- [ ] Build the install page from its design.

## Open threads

- The designs show the desktop width. The narrow widths are designed before a page is built for them.
