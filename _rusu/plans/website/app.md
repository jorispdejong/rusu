# App

## What & why

The pages of the website are designed, and a design reaches nobody. A person needs a site to open. This plan holds `apps/website`, the app that serves the pages. What each page holds is held by [pages.md](pages.md), and how it looks by its design. What the site shares with the docs is held by [workspace/](../workspace/README.md).

## Approach

`apps/website` is a Next.js app with the App Router, the package `@rusu/website`. Every page is built ahead of time, since nothing on the site differs per reader. In development it listens on port 3000.

The app takes its TypeScript, ESLint and PostCSS setup from `@rusu/config`. Its stylesheet imports Tailwind and the theme of `@rusu/ui`, and holds nothing else. It compiles the packages of the workspace it imports.

The values of a page, its sizes, colours and text, are taken from its design. The designs show the desktop width. Below it, a page follows the properties under Responsive behavior in [website-ui.md](../../conventions/website-ui.md), with no design of its own.

### The shell

The root layout sets the language to English, loads the fonts of `@rusu/ui` and renders the header above the page. Each page renders its own `main`, and the body is at least as tall as the screen.

The header is the `SiteHeader` of `@rusu/ui`. Its logo leads to the home page. Its navigation holds Install, a link inside the site, Docs, which opens `docs.rusu.app` in a new tab, and the theme icon. Install is marked as the current page while the install page is open. The theme icon is a drawn sun, hidden from assistive technology, and does nothing, because the site has no dark theme.

The footer is rendered by the home page, after its `main`. It holds the gradient rule of the brand, hidden from assistive technology, the logo beside the description of the site, and a navigation named "Footer" with Install, Docs and the GitHub icon. The GitHub icon opens the repository in a new tab and is named "GitHub (opens in a new tab)" for a screen reader. A link in the header or the footer turns blue on hover.

The title of a page is its own name, followed by "Rusu". The home page carries the name of the site alone. The description of the site is the headline, "The project engine for agents".

### The routes

- `/` is the home page.
- `/install` is the install page.
- `/robots.txt` allows every crawler and names the sitemap.
- `/sitemap.xml` lists both pages under `https://rusu.app`.

A route file only sets its metadata and renders the component of its page. The code of a page lives in a folder named after the page, `home/` or `install/`. What more than one page shows lives in a folder beside them: `shell/` for the header and the footer, `prompt/` for the prompt and the button that copies, `links/` for the links Install and Docs, and `section/` for the parts a section is built from.

### The prompt and the button that copies

The prompt is the prompt of `@rusu/utils`, in a white box with the label "Tell your agent" on a tab above its left end and a button that copies it at its right. The hero and the closing section show it with Install and Docs below it. Install carries an arrow pointing right, and Docs is an external link of `@rusu/ui`.

The button that copies writes its text to the clipboard. It reads "Copy", then "Copied" or "Not copied" for two seconds, then "Copy" again, and a second press starts the two seconds over. Its name for a screen reader is its label followed by what it copies, such as "Copy the prompt". A status region beside it announces "Copied to the clipboard", or on a failure that the text could not be copied and is copied by hand. A failure is also written to the console.

### The parts of a section

- **The label** stands above a headline in small, widely spaced blue capitals.
- **The stress** sets the stressed part of a headline in a gradient from blue to cyan.
- **A pool** is a soft radial light behind a figure, hidden from assistive technology and from the pointer.

### The home page

The home page renders the hero, "What the project holds", "How it works", "In the box" and the closing section, then the footer.

- **The hero** places its marks of projects at fixed points of a frame 1440 pixels wide, centred on the page. They are files of the kit and of the explorations of `@rusu/brand`, and show only from the width `lg` up.
- **What the project holds** and **How it works** lay their figures out at fixed points from the width `xl` up, scaled to 0.87 below 1440 pixels. Below `xl`, the parts of a figure stack, and its connecting lines and threads are left out. The figure of "How it works" is one image for a screen reader, with a short description of what it shows.
- **In the box** shows the commands of the binary in a block of code that scrolls inside its frame.
- **The closing section** shows the mark of Rusu, cropped by its card, only from the width `xl` up.

Every mark and every line of a figure is hidden from assistive technology.

### The install page

The install page renders its opening, the prompt in its card, and the section "By hand", with no footer. Each command of an install is a card with a button that copies it. Its prompt sign, `$` or `>`, cannot be selected and is not copied, and a command too wide for its frame scrolls inside it. The three commands `rusu init`, `rusu upgrade` and `rusu self update` follow, side by side from the width `md` up.

## Steps

- [x] Stand up the app with its shell, its routes and the first line of each page.
- [x] Build the header and the footer from their designs.
- [x] Build the home page from its design.
- [x] Build the install page from its design.

## Open threads

No open threads yet.
