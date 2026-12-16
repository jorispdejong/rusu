# App

## What & why

The pages of the website are designed, and a design reaches nobody. A person needs a site to open. This plan holds the app in `apps/website`: its setup, its root layout, its routes, what a search engine and a shared link read, and the page not found. What each page holds is held by [pages.md](pages.md). What the site shares with the docs is held by [workspace/](../workspace/README.md).

## Approach

`apps/website` is a Next.js app with the App Router, the package `@rusu/website`. Every page is built ahead of time, since nothing on the site differs per reader. In development it listens on port 3000.

The app takes its TypeScript, ESLint and PostCSS setup from `@rusu/config`. Its stylesheet imports Tailwind, the theme of `@rusu/ui` and the motion of `@rusu/ui`, and holds nothing else. It compiles the packages of the workspace it imports.

The values of a page, its sizes, colours and text, are taken from its design. The hero of the home page has no design, as [pages.md](pages.md) holds, and its values are held by [home.md](home.md) and [hero-mark.md](hero-mark.md). The designs show the light theme at the desktop width. The dark theme takes the dark values of the tokens, and a part that does not hold in them takes the `dark:` variant. Below the desktop width, a page follows the properties under Responsive behavior in [website-ui.md](../../conventions/website-ui.md), with no design of its own.

### The root layout

The root layout sets the language to English, loads the fonts of `@rusu/ui` and renders the header above the page. Each page renders its own `main`, and the body is at least as tall as the screen.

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

A search engine reads the summary of the site as the description of the home page and of the page not found: Rusu keeps a project ready for agents, each comes in cold, does its part and leaves the project ready for the next. The install page has a description of its own, which offers the agent first and the one command second. The home page and the install page each name their own address as canonical.

A shared link of any page shows the home page: the headline "The project engine for agents" as its title, the summary of the site below it, and the address of the home page. It asks for a large picture and names none.

The tab shows the mark of the kit. The browser colours its bar in the ground colour of the theme the system prefers.

### The page not found

The page not found fills the space under the header with a pool of mint, the turning mark with its lobes far apart, the label "Page not found", the headline "Nothing lives here. The project does." and a link back to the home page. It has no footer.

## Steps

- [x] Stand up the app with its setup, its root layout and its routes.
- [x] Add the page not found.

## Open threads

- What a shared link shows waits for the answer to Q2 in [QUESTIONS.md](QUESTIONS.md).
