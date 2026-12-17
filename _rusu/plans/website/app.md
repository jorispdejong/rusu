# App

## What & why

A page that exists only as a design reaches nobody. A person needs a site to open. This plan holds the app in `apps/website`, with its setup, its root layout, its routes, and what a search engine and a shared link read. What each page holds is held by [pages.md](pages.md). The page not found is held by [not-found.md](../workspace/not-found.md). What the site shares with the docs is held by [workspace/](../workspace/README.md).

## Approach

`apps/website` is a Next.js app with the App Router, the package `@rusu/website`. Every page is built ahead of time, since nothing on the site differs per reader. In development it listens on port 3000.

The app takes its TypeScript, ESLint and PostCSS setup from `@rusu/config`. Its stylesheet imports Tailwind, the theme of `@rusu/ui` and the motion of `@rusu/ui`, and holds nothing else. It compiles the packages of the workspace it imports. Every image is a vector file or a file made at its final size, so the app switches off the image optimiser of Next.js. The security headers and the caching of pages are shared with the docs, as [utils.md](../workspace/utils.md) holds.

### The root layout

The root layout sets the language to English, loads the fonts of `@rusu/ui` and renders the header above the page. Each page renders its own `main`. The body is at least as tall as the screen.

The root layout also runs the theme script and the watch for failed scripts of `@rusu/ui` in the head, before the page paints.

### The routes

- `/` is the home page.
- `/install` is the install page.
- `/install.sh` and `/install.ps1` lead to the install script of that name in the newest release on GitHub. The redirect is temporary, so a browser asks again each time and the scripts can move. The site never serves a script itself, because a push to `main` would then change what a new user runs.
- `/robots.txt` allows every crawler and names the sitemap.
- `/sitemap.xml` lists both pages under `https://rusu.app`.
- Any other address shows the page not found, which the sitemap leaves out. An agent gets its text there instead, from the route `/missing`.

A route file only sets its metadata and renders the component of its page. The code of a page lives in a folder named after the page. What more than one page shows lives in a folder beside them, named after its job.

### What a search engine and a shared link read

The page title of the home page is "Rusu | The project engine for agents". Every other page is titled with its own name, followed by "| Rusu".

The summary of the site is the description of the home page and of the page not found. It says that Rusu keeps a project ready for agents, and that each agent comes in cold, does its part and leaves the project ready for the next. The install page has a description of its own, which says that Rusu is made for agents and that a person asks theirs to add it. The home page and the install page each name their own address as canonical. The page not found names none. The home page also states the name of the site, "Rusu", as structured data, which a search engine shows above a result.

A shared link shows a preview of the page it leads to, with a title, a text, an address and a large picture of its own. A page added to the site gets all four.

- **The home page** has the headline "The project engine for agents" as its title and the summary of the site as its text. Its picture shows the name "rusu" very large above that headline, beside the mark of Rusu.
- **The install page** has the title "Install Rusu" and its own description as its text. Its picture shows the headline of the page above the prompt.
- **The page not found** shows the preview of the home page.

Each picture is designed in Paper in the light theme, at 1200 by 630 pixels, and holds no button. The site serves it as a JPEG in sRGB at twice that size, kept under 500 kilobytes, because some chat apps leave out a heavier picture. A picture in the wider colour space of a Mac screen looks dull where its colour profile is dropped. It lies beside the route as `opengraph-image.jpg`, with the text that describes it in `opengraph-image.alt.txt`. A change to a headline or to the prompt changes the picture that shows it.

The tab shows the mark of the [kit](../brand/logo/kit.md). `/favicon.ico` holds it for a reader that takes no vector file, and the icon of a phone's home screen is the apple icon of the kit. The browser colours its bar in the ground colour of the theme the system prefers.

## Steps

- [x] Stand up the app with its setup, its root layout and its routes.
- [x] Give each page a preview of its own for a shared link.

## Open threads

No open threads yet.
