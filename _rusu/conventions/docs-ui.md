# Docs UI

This guide holds the character of `apps/docs`, the site at `docs.rusu.app`. It describes what makes a page of the docs right, so it stays true when a single part is redesigned. Read [paper.md](paper.md) for how a change is designed, and [workspace.md](workspace.md) for how colour and type reach the code.

The docs have two readers. A person wants to understand how Rusu works. An agent wants text it can act on, and is often sent there by a person who said "Read docs.rusu.app and add Rusu to my project". A page that serves only one of them fails the other.

The docs share the brand, the tokens and the header with [the website](website-ui.md). They read as a reference and not as a pitch.

## What is settled and what is not

The site is a skeleton. Its structure is settled and is stated below. Its look beyond the brand is not designed yet, and what the docs say is held by the plans under [docs/](../plans/docs/README.md). A change to the look is designed first, as [paper.md](paper.md) states, and this guide grows with each design.

## Principles

- **Reading comes first.** Every choice on a page serves a reader working through prose.
- **The reader always knows where they are.** Their place in the whole body of pages is visible on every page.
- **Structure lives in the content.** A page is a plain Markdown file. The site gives each Markdown form its look, and a page holds no layout of its own.
- **Every page leaves the site as Markdown.** An agent reads the Markdown and never has to take a rendered page apart.
- **Nothing decorates the reading path.** No figure, pool of light or mark stands between the reader and the prose.

## Content

- **A page is one Markdown file in `apps/docs/content/`.** Its first line is its title, as a level-one heading. A file without one fails the build.
- **The path of a file is the path of its page.** `index.md` is the page of its folder. A number before a name, such as `02-reference`, sets the order and is left out of the address.
- **A folder with pages has an `index.md`.** A page then always has a parent to lead back to.
- **The order of the files is the reading order.** Previous and next follow it, depth first.
- **Raw HTML in a page is not rendered.** A page that needs a form Markdown lacks gets that form added to the site, as a design.

## Wayfinding

A page answers three questions at all times: what the docs hold, where this page stands in them, and where the reader is inside the page.

- The tree of pages stands beside the content, and marks the current page.
- An outline of the page's sections follows the reader on a wide screen, and marks the section being read.
- A page below the top names its parent above its title, as a link.
- Every page ends with the previous and the next page in reading order.
- Each rail scrolls on its own, so a long tree never pushes the content away.

## Reading

- The prose holds one narrow column on every screen. Extra width goes to the rails, never to the measure.
- The title, the prose and the previous and next links share one left edge.
- A heading inside a page has an address of its own, so a section can be linked.
- A link inside the prose is `blue` and underlined. A link to another site opens a new tab, shows the arrow and says so.
- Code stands in a framed block and scrolls sideways inside it. A table does the same.
- Emphasis is weight, never a new colour.

## For an agent

- **The Markdown of a page is served at the address of the page with `.md` added,** and the first page at `/index.md`. It is the file as written, title included.
- **Every page offers its Markdown to a person too,** through a control beside the title that copies it and one that opens it.
- **A page is written so that it can be acted on alone.** A command stands in a code block, exactly as it is typed.
- The addresses that serve Markdown are kept out of search engines. The pages themselves are listed in the sitemap.

## Colour and type

The colours and typefaces are the brand tokens, used as [website-ui.md](website-ui.md) states them: `ground` for the page, `ink` for text, `blue` for links, for the current place and for the label above a title, Sora SemiBold for titles and headings, Manrope for prose and JetBrains Mono for code. `coral` marks an action and has no place in the prose. The docs have the light and the dark theme of the website, and the same switch in the header moves between them.

## Responsive behavior

- As the screen narrows, the outline of the page goes first. Then the tree of pages folds into a control above the content.
- The reading column never changes its measure to fill a wide screen.
- A page never scrolls sideways. Wide content scrolls inside its own frame.

## Accessibility

- A page uses real landmarks: a labelled navigation for the tree, one for the outline, an article for the content.
- The current page and the current section are announced as current.
- Every control has a name that says what it does. A control that changes its label, such as the copy button, announces the change.
- Every link and control shows a visible focus ring.
- Body prose holds strong contrast. It is never set in a faded ink.

## Voice

The docs speak plainly, to a reader who wants to act. A sentence states one fact. A page names the reader's next step and not the features of Rusu. An empty or failed state says what happened and what to try.

## Review list

Before a page or a part of the docs is done, check these.

- The prose holds its narrow column, and nothing competes with it.
- The reader can tell where the page stands and which section they are in.
- The page ends with previous and next.
- The Markdown of the page is served at its address with `.md`, and can be copied from the page.
- A new page is a Markdown file with a title on its first line, in the right place in the order.
- Every colour is a token, and no decoration stands in the reading path.
- The page holds at a phone width without scrolling sideways.
- Landmarks, current markers, names of controls and focus hold up.
