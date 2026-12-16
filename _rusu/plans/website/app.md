# App

## What & why

A page that exists only as a design reaches nobody. A person needs a site to open. This plan holds the app in `apps/website`, with its setup, its root layout, its routes, and what a search engine and a shared link read. What each page holds is held by [pages.md](pages.md). How the page not found is built is held by [not-found.md](not-found.md). What the site shares with the docs is held by [workspace/](../workspace/README.md).

## Approach

`apps/website` is a Next.js app with the App Router, the package `@rusu/website`. Every page is built ahead of time, since nothing on the site differs per reader. In development it listens on port 3000.

The app takes its TypeScript, ESLint and PostCSS setup from `@rusu/config`. Its stylesheet imports Tailwind, the theme of `@rusu/ui` and the motion of `@rusu/ui`, and holds nothing else. It compiles the packages of the workspace it imports.

### The root layout

The root layout sets the language to English, loads the fonts of `@rusu/ui` and renders the header above the page. Each page renders its own `main`. The body is at least as tall as the screen.

The root layout also runs the theme script of `@rusu/ui` in the head, before the page paints.

### The routes

- `/` is the home page.
- `/install` is the install page.
- `/robots.txt` allows every crawler and names the sitemap.
- `/sitemap.xml` lists both pages under `https://rusu.app`.
- Any other address shows the page not found, which the sitemap leaves out.

A route file only sets its metadata and renders the component of its page. The code of a page lives in a folder named after the page. What more than one page shows lives in a folder beside them, named after its job.

### What a search engine and a shared link read

The page title of the home page is "Rusu, the project engine for agents". Every other page is titled with its own name, followed by "| Rusu".

The summary of the site is the description of the home page and of the page not found. It says that Rusu keeps a project ready for agents, and that each agent comes in cold, does its part and leaves the project ready for the next. The install page has a description of its own, which says that Rusu is made for agents and that a person asks theirs to add it. The home page and the install page each name their own address as canonical.

A shared link of any page shows the preview of the home page. Its title is the headline "The project engine for agents", its text is the summary of the site, and its address is that of the home page. The preview asks for a large picture and names none.

The tab shows the mark of the [kit](../brand/logo/kit.md). The browser colours its bar in the ground colour of the theme the system prefers.

## Steps

- [x] Stand up the app with its setup, its root layout and its routes.

## Open threads

- What a shared link shows waits for the answer to Q2 in [QUESTIONS.md](QUESTIONS.md).
