# App

## What & why

The pages of the website are designed, and a design reaches nobody. A person needs a site to open. This plan holds `apps/website`, the app that serves the pages. What each page holds is held by [pages.md](pages.md), and how it looks by its design. What the site shares with the docs is held by [workspace/](../workspace/README.md).

## Approach

`apps/website` is a Next.js app with the App Router, the package `@rusu/website`. Every page is built ahead of time, since nothing on the site differs per reader. In development it listens on port 3000.

The app takes its TypeScript, ESLint and PostCSS setup from `@rusu/config`. Its stylesheet imports Tailwind, the theme of `@rusu/ui` and the motion of the site, and holds nothing else. It compiles the packages of the workspace it imports.

The values of a page, its sizes, colours and text, are taken from its design. The hero of the home page has no design, as [pages.md](pages.md) holds, and its values are held here. The designs show the light theme, and the dark theme takes the dark values of the tokens. The designs show the desktop width. Below it, a page follows the properties under Responsive behavior in [website-ui.md](../../conventions/website-ui.md), with no design of its own.

### The shell

The root layout sets the language to English, loads the fonts of `@rusu/ui` and renders the header above the page. Each page renders its own `main`, and the body is at least as tall as the screen.

The root layout also runs the theme script of `@rusu/ui` in the head, before the page paints.

The header is the `SiteHeader` of `@rusu/ui`, which stays at the top of the window. Its logo leads to the home page. Its navigation holds Install, a link inside the site, Docs, which opens `docs.rusu.app` in a new tab, and the theme switch of `@rusu/ui`. Install is marked as the current page while the install page is open. At a phone width the navigation gives way to the menu of the header, which holds Home, Install, Docs, GitHub and the labelled theme switch in large display type. Docs and GitHub open a new tab, and the link of the open page is blue.

The footer is rendered by the home page, after its `main`. It holds the gradient rule of the brand, hidden from assistive technology, the logo beside the description of the site, and a navigation named "Footer" with Install, Docs and the GitHub icon. The GitHub icon opens the repository in a new tab and is named "GitHub (opens in a new tab)" for a screen reader. A text link in the header or the footer turns blue on hover, and a blue line grows under it from the left. The line stays under the link of the open page.

The page title of the home page is "Rusu, the project engine for agents". Every other page is titled with its own name, followed by "| Rusu". The description of the site, "The project engine for agents", is the headline, and the footer shows it. The description a search engine and a shared link read is the summary of the site: Rusu keeps a project ready for agents, each comes in cold, does its part and leaves the project ready for the next. A shared link shows the description as its title and the summary below it. The home page and the install page each name their own address as canonical. The tab shows the mark of the kit, and the browser colours its bar in the ground colour of the theme the system prefers.

### The dark theme

Most of a page changes with the values of the tokens alone. A few parts take the `dark:` variant.

- The blue gradient of the card of the engine in "In the box" and of the card of the closing section is mixed toward surface, so each card is a dark surface with a low glow of blue and cyan rather than a blue panel. The label of the engine card is cyan, and a link of the closing card fades its white on hover in place of turning mint.
- These two cards, the box of the prompt and the terminal of "How it works" take a faint ring of ink at 10%, because a shadow does not show on the dark ground.

### The routes

- `/` is the home page.
- `/install` is the install page.
- `/robots.txt` allows every crawler and names the sitemap.
- `/sitemap.xml` lists both pages under `https://rusu.app`.
- Any other address shows the page not found, which the sitemap leaves out.

A route file only sets its metadata and renders the component of its page. The code of a page lives in a folder named after the page, `home/`, `install/` or `not-found/`. What more than one page shows lives in a folder beside them: `shell/` for the header and the footer, `prompt/` for the prompt and the button that copies, `links/` for the links Install and Docs, `section/` for the parts a section is built from, and `motion/` for how a part moves. The hero draws with `scene/`, the canvas it moves on, and `mark/`, the mark drawn on it.

### The prompt and the button that copies

The prompt is the prompt of `@rusu/utils`, in a box of the surface colour with the label "Tell your agent" on a tab above its left end and a button that copies it at its right. The hero and the closing section show it with Install and Docs below it. Install carries an arrow pointing right, and Docs is an external link of `@rusu/ui`.

The button that copies writes its text to the clipboard. A copy holds for two seconds, and a second press starts the two seconds over. While it holds, the word "Copy" slides up out of the button, a check slides in and draws itself, and the button turns from coral to mint with ink. A bubble in ink, with its text in the ground colour, rises above the button with what to do next: "Copied. Paste it to your agent." for the prompt, "Copied. Paste it in your terminal." for a command of an install. On a failure the button keeps "Copy", the bubble reads "Could not copy. Select the text instead.", and the failure is written to the console. The bubble is the status region, so a screen reader announces it. The name of the button for a screen reader is "Copy" followed by what it copies, such as "Copy the prompt".

The box around a copied text answers too. The box of the prompt glows cyan and its text turns blue, the dark box of the install page glows cyan, and a card of a command takes a cyan ring. A click on a prompt or a command selects all of it, so it can be copied by hand.

### The parts of a section

- **The label** stands above a headline in small, widely spaced blue capitals.
- **The stress** sets the stressed part of a headline in a gradient from blue to cyan and back, which flows slowly along it.
- **A pool** is a soft radial light behind a figure, hidden from assistive technology and from the pointer. It slowly grows and shrinks.

### Motion

`motion/motion.css` holds the easings and the animations of the site, and `motion/rise.ts` the classes and delays a part takes to rise in or to lift on hover.

A part that rises in as it enters the window stands inside a `Reveal`. The `Reveal` marks itself shown once a fifth of it is in view, and never hides it again. Until then, the variant `waiting` holds its parts lowered and transparent, or a line undrawn, and each part moves to its place with its own delay. `waiting` applies only while scripts run and the reader has not asked for reduced motion, so without either the parts stand in place from the start. An opening that rises in on load, as the hero and the opening of the install page do, takes the animation `rise` instead.

For a reader who asked for reduced motion, every animation and transition of the site ends at once, plays a single time and waits for nothing. The page keeps the height of the header free above a part it scrolls to.

A link with an arrow moves its arrow the way it points on hover. A card that lifts on hover rises a little and casts a soft shadow.

### The home page

The home page renders the hero, "What the project holds", "How it works", "In the box" and the closing section, then the footer.

- **The hero** fills the first screen and is at least 680 pixels tall. It starts behind the header, so its light runs under the bar, and its content stands at the middle of the window's height. From the width `lg` up, the headline and the prompt stand on the left and one large mark on the right. Below `lg`, the mark stands above them and they are centred. The headline breaks into "The project", "engine" and the stressed "for agents", which rise in one after another, then the prompt with its links. The mark hovers above a soft shadow and a pool of mint, bobs a little, breathes and turns slowly. Agents work on it, as [the mark of the hero](#the-mark-of-the-hero) holds.
- **What the project holds** and **How it works** lay their figures out at fixed points from the width `xl` up, scaled to 0.87 below 1440 pixels. Below `xl`, the parts of a figure stack, and its connecting lines and threads are left out. The figure of "How it works" is one image for a screen reader, with a short description of what it shows.
- **What the project holds** raises its label, headline and text in turn. In its figure the opened mark turns and grows into place, the leader lines draw themselves to their dots, and the four parts rise in turn. An agent, a dot in a ring of the surface colour, travels along each of the three paths into the mark and fades, in a loop of nine seconds, three seconds after the one before.
- **How it works** plays its terminal as it comes into view: in each line the folder appears and `rusu init` is typed, then the thread of that project draws itself and its mark springs into place. The lines follow each other 450 milliseconds apart. The cursor of the last line blinks, and the marks drift.
- **In the box** shows the commands of the binary in a block of code that scrolls inside its frame. Its three cards rise in turn and lift on hover, and the line marks in two of them turn once in three minutes.
- **The closing section** rises in with its card, its headline and its prompt. It shows the mark of Rusu, cropped by its card and slowly growing and shrinking, only from the width `xl` up.

The gradient rule of the footer flows like the stress. Every mark and every line of a figure is hidden from assistive technology.

### The mark of the hero

The mark of the hero is drawn by the site on a canvas, hidden from assistive technology, from the geometry of the mark of Rusu: a ring of overlapping ellipses, each clipped under the one before it, filled with a sweep of a tone and a soft white glow. A form of the mark may also be drawn as rings, the outlines of its loops. The tones are mixed from the brand tokens and are the same in both themes. In the dark theme the shadow under the mark is a glow of cyan. The canvas draws only while it is in view, at a pixel ratio of at most two, and reads no pointer and no press.

Agents, coral dots in a ring of the surface colour with a trail, fly in from the edge of the canvas, circle one lobe, and fly out again with a ripple. While an agent works, its lobe moves out and glows. Each agent takes the mark at most one step further, and only after the last step has finished. The steps first climb a fixed ladder of forms: two, three and four bare rings, the mark of Rusu, and filled marks of five, six, seven and eight lobes. A form with one lobe more starts the new lobe where the first lobe stands, and the lobes spread apart until they stand evenly.

Ten layers then grow around the bloom of eight lobes one at a time. Each layer is the same bloom, filled, in a tone of its own, 1.3 times larger than the one inside it and turned a sixteenth of a turn further. As a layer grows the view zooms out, so the newest layer takes the place of the outermost on the page, the layers inside it shrink toward the centre, and one smaller than five pixels is no longer drawn. The mark and its shadow also grow on the page, by about a fifth across the ten layers. The agents work on the lobes of the outermost layer, and each layer lets one more agent come at once and makes them arrive sooner. After the last layer the mark holds for five seconds. The step after it seeds the next project: no agent arrives any more and those present fade, the layered mark swells and fades while two bare rings grow from its centre, and the ladder starts over from them.

A short log under the mark names each agent by three hex symbols and what it does: it joined and read the plans, it reached a milestone of a software project that grows, and it handed over, ready for the next. Each step of the ladder has a milestone of building the project, from scaffolding the repository to covering it with tests, and each layer has a milestone of scaling it, from splitting the app into services to shipping version 2. The step that seeds the next project reads that the agent started the next project. The log shows the last three lines, is hidden from assistive technology, and is hidden below `lg`.

For a reader who asked for reduced motion, no agent comes, the canvas shows the mark of Rusu, and the scene is advanced ten seconds and drawn, then holds still.

### The install page

The install page renders its opening, the prompt in its card, and the section "By hand", with no footer. The opening and the card of the prompt rise in on load, and the parts of "By hand" rise in as they enter the window. Each command of an install is a card with a button that copies it. Its prompt sign, `$` or `>`, cannot be selected and is not copied. A command too wide for its frame scrolls inside it without a scroll bar and fades out at its right edge. The three commands `rusu init`, `rusu upgrade` and `rusu self update` follow, side by side from the width `md` up, as cards that lift on hover.

### The page not found

The page not found fills the space under the header with a pool of mint, the turning mark with its lobes far apart, the label "Page not found", the headline "Nothing lives here. The project does." and a link back to the home page. It has no footer.

## Steps

- [x] Stand up the app with its shell, its routes and the first line of each page.
- [x] Build the header and the footer from their designs.
- [x] Build the home page from its design.
- [x] Build the install page from its design.
- [x] Keep the header in view with a menu at a phone width, let the hero fill the first screen, answer a copy with what to do next, and set the site in motion.
- [x] Add the page not found.
- [x] Build the hero of the home page around the mark that agents shape.

## Open threads

No open threads yet.
