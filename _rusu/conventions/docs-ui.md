# Docs UI

This guide holds the character of `apps/docs`, the site at `docs.rusu.app`. It describes what makes a page of the docs right, so it stays true when a single part is redesigned. Read [paper.md](paper.md) for how a change is designed, and [workspace.md](workspace.md) for how colour and type reach the code.

The docs have two readers and three parts, as [the docs](../plans/docs/README.md) hold. For agents is written for an agent that is about to add Rusu to a project. A person often sends it straight to `/for-agents`, through the prompt that [utils.md](../plans/workspace/utils.md) holds. Its pages cover only what an agent needs before the project holds `_rusu/`, and stop where `rusu init` takes over. They are text an agent can act on, and a person may read them too. For humans and Ideas are written for a person, through figures. For humans teaches a person who knows nothing, from the whole picture down. Ideas is where the user designs a system that is in progress or only an idea. An agent reads a figure poorly, so no page for agents depends on one. The first page, at `/`, stands in no part. It asks the reader whether they are an agent or a human, and leads each to their own part.

The docs share the brand, the tokens, the logo, the code of the moving mark and the theme switch with [the website](website-ui.md), and have a header of their own. The pages for agents read as a reference and not as a pitch. The pages for a person are held to the bar of the website, as [their section](#the-pages-for-a-person) states.

## What is settled and what is not

The first page is designed, and is held by [first-page.md](../plans/docs/site/first-page.md). The pages for agents are written, and what they say is held by [for-agents/](../plans/docs/for-agents/README.md). Their structure is settled and is stated below. Their look beyond the brand is not designed yet. For humans is held by the plans under [for-humans/](../plans/docs/for-humans/README.md), and Ideas by those under [ideas/](../plans/docs/ideas/README.md). A change to the look is designed first, as [paper.md](paper.md) states, and this guide grows with each design.

## Principles

- **Reading comes first.** Every choice on a page serves a reader working through prose.
- **The reader always knows where they are.** Their place in the whole body of pages is visible on every page.
- **Structure lives in the content.** A page is a plain Markdown file. The site gives each Markdown form its look, and a page holds no layout of its own. The first page and the figures of a page for a person are the two exceptions. The first page is built in code, and the figures are added as [their section](#the-pages-for-a-person) states.
- **Every page leaves the site as Markdown.** An agent reads the Markdown and never has to take a rendered page apart.
- **Nothing decorates the reading path of a page for agents.** No figure, pool of light or mark stands between the reader and the prose. A figure belongs on a page for a person.

## Content

- **A page is one Markdown file in `apps/docs/content/`.** Its first line is its title, as a level-one heading. A file without one fails the build.
- **The path of a file is the path of its page.** The page of a folder is the `index.md` in it, or a file beside it with the same name, such as `02-reference.md` beside `02-reference/`. The number before a name sets the order and is left out of the address.
- **A folder with pages has a page of its own.** The pages in it then have a parent to lead back to. Only the folder of a part may go without one. Any other folder without one fails the build.
- **Every page but the first stands in the folder of its part,** such as `01-for-agents/`, so its address starts with the name of the part. A page in no part fails the build.
- **The `index.md` at the top is the Markdown of the first page,** and an agent reads it in place of that page. It is written for an agent alone and stays a few lines long, because the user asked that the first page be "easy and cheap to read for an agent".
- **The order of the files is the reading order.** Previous and next follow it, depth first.
- **Raw HTML in a page is not rendered.** A page that needs a form Markdown lacks gets that form added to the site, as a design.

## Wayfinding

A page answers three questions at all times: what the docs hold, where this page stands in them, and where the reader is inside the page.

- The header names two parts as sections, "For agents" and "For humans", centred. It always stays at the top, with its rule below, and does not change as the page scrolls. It stays put at the top and the bottom of the page too, because the user wants it "fixed at its position" and not moving with the bounce of the scroll.
- Ideas, the part that holds designs in progress, has no visible section, so it does not clutter the public face of the docs. It has a link once it holds a design. The link stands right of "For humans", takes no width and is invisible until the pointer or the keyboard focus is on it, so For agents and For humans stay centred. While a page of Ideas is open it shows with the pill of an open section, and the three sections slide smoothly to stand centred together.
- The section of the current part has a soft pill behind it. Its text is never bold and reads the same whether its part is open or not.
- The first page stands in no part. It has the header with no section marked, and no tree of pages, outline or previous and next.
- The tree of pages stands beside the content, holds only the part of the current page, and marks the current page with the pill of the header. In For agents, the top page of the part is listed under its own title.
- On a wide screen, For humans and Ideas each have a row of tabs below the header, one for the top page of the part, where it has one, and one for each of its sections. The tree of pages then holds only the open section, with the page of that section listed as its overview at the same level as the pages one level below it. The user asked for the tabs to behave like the subheader of their 7Scholar learn app, with the tabs centred, the underline of the open tab exactly as wide as its text, and a muted ground, and for their text to be slightly smaller than the small text of the header. The user chose short labels for the tabs, such as Usage for Using it, and chose to keep the titles and addresses of the pages as they are.
- An outline of the page's sections follows the reader of a page for agents on a wide screen, and marks the section being read. A page for a person has no outline, so its figures span the main area.
- A page names its parent above its title, as a link, when the parent stands in the same part.
- Every page of a part ends with the previous and the next page in reading order. They stay inside their part, so they never lead from one part into another.
- Each rail scrolls on its own, so a long tree never pushes the content away.
- A move from one page to another fades the old page out and the new page in. The user asked for it "very quickly but smooth". The header stands still through it.

## Reading

- The prose holds one narrow column on every screen. Extra width goes to the rails, never to the measure.
- The title, the prose and the previous and next links share one left edge.
- A heading inside a page has an address of its own, so a section can be linked.
- A link inside the prose is `blue` and underlined. A link to another site opens a new tab, shows the arrow and says so.
- Code stands in a framed block and scrolls sideways inside it. A table does the same.
- Emphasis is weight, never a new colour.

## For an agent

- **The Markdown of a page is served at the address of the page with `.md` added,** and that of the first page at `/index.md` and `/llms.txt`. It is the file as written, title included.
- **An agent that asks for the plain address of a page gets its Markdown.** A request that accepts `text/markdown`, or that comes from `curl` or `wget`, is answered with the Markdown, and every other request with the rendered page. Every rendered page names its Markdown address in its head. How this works is held by [markdown.md](../plans/docs/for-agents/markdown.md).
- **A page for agents offers its Markdown to a person too,** through a control beside the title that copies it and one that opens it. A page for a person has no such control, because the user said these pages are "only for users to understand how Rusu works under the hood".
- **A page is written so that it can be acted on alone.** A command stands in a code block, exactly as it is typed.
- The addresses that serve Markdown are kept out of search engines. The pages themselves are listed in the sitemap.

## Colour and type

The colours and typefaces are the brand tokens, used as [website-ui.md](website-ui.md) states them: `ground` for the page, `ink` for text, `blue` for links, for the current place and for the label above a title, Sora Medium for the title and the headings of the second level, Manrope SemiBold for the headings below them, Manrope for prose and JetBrains Mono for code. `coral` marks an action and has no place in the prose. A figure gives the colours a meaning of their own, as [the section of the pages for a person](#the-pages-for-a-person) states. The docs have the light and the dark theme of the website, and the same switch in the header moves between them.

## Responsive behavior

- As the screen narrows, the outline of the page goes first. Below the width `lg` the sections, the tabs of a part and the tree of pages give way to one menu in the header, which covers the screen when it opens. The user named the narrow screen of `learn.chatgpt.com/docs` as its inspiration. The header then holds the logo and the menu button alone, and nothing stands between it and the page. The menu is held by [menu.md](../plans/docs/site/shell/menu.md).
- The reading column never changes its measure to fill a wide screen.
- A page never scrolls sideways. Wide content scrolls inside its own frame.

## Accessibility

- A page uses real landmarks: a labelled navigation for the tree, one for the outline, one for the tabs of a part, an article for the content.
- The current page and the current section are announced as current.
- Every control has a name that says what it does. A control that changes its label, such as the copy button, announces the change.
- Every link and control shows a visible focus ring.
- Body prose holds strong contrast. It is never set in a faded ink.

## Voice

The docs speak plainly, to a reader who wants to act. A sentence states one fact. A page names the reader's next step and not the features of Rusu. An empty or failed state says what happened and what to try.

## The pages for a person

For humans lives at `/for-humans` and the designs of Ideas under `/ideas`. Both are made of pages that show a person an idea through figures. Their bar is the website, which is high. A figure is meant to impress, and to feel alive the way the website does. Read [website-ui.md](website-ui.md) as well before you design one, with the `MEMORY.md` of [the website](../plans/website/MEMORY.md) and of [the docs](../plans/docs/MEMORY.md).

### The page

- **A page for a person is a Markdown file and figures in code.** The Markdown holds the title, one heading per figure and short prose under each heading. It holds no markup for a figure. So an agent at the `.md` address gets text it can read.
- **On a page of For humans the figures carry everything the page has to say.** The prose only adds to them, and a point that only the prose makes is a fault of the figure, as [for-humans/](../plans/docs/for-humans/README.md) holds.
- **A figure stands between the heading it belongs to and the prose under that heading.**
- **A page for a person keeps the header, the tree of pages, the parent link, the title, and previous and next.** It has no outline beside it, and no control that hands out the Markdown. Its prose keeps the narrow column, and a figure spans the full width of the main area.
- **What a page says, and how the pages read as one part, is held by the plans of its part,** [for-humans/](../plans/docs/for-humans/README.md) or [ideas/](../plans/docs/ideas/README.md). Read it, and the plan of the page, before you work on a page.

### The figure

- **A figure teaches one idea, with a few large forms.** An idea of its own gets a figure of its own, under its own heading. A figure of thirty small parts says everything at once and teaches nothing.
- **A figure stands on a stage.** The stage is a rounded, softly tinted panel with pools of light inside it, like the card of "What the project holds" on the home page of the website. It shares the left edge of the prose and runs wide to the right.
- **Every drawn thing has a name, or is left out.** In a figure about `_rusu/`, the folder is the bright, named centre, and its parts stand inside it.
- **Everything stays inside the stage.** No path, tail or name tag is cut by its edge, and nothing covers the narrated line or the rail. A name tag or a route never lies over a label.
- **A name is written as it is typed.** `PROJECT.md` reads `PROJECT.md`. A file, a folder or a command is never set in capitals by styling, because a name is case-sensitive.
- **A form has depth.** It carries the gradients of the brand, a soft shadow and light on its surfaces, as the forms of the website do. A flat wireframe of thin lines is a fault. A block of For humans is flat instead, with no shadow and no bottom edge, as [for-humans/](../plans/docs/for-humans/README.md) holds.
- **The light theme is judged first,** because a person's first look is light. Pools, glow and dimming have their own strength in each theme.

### Colour and form

- **Colour is ownership.** `coral` is an agent, its path and whatever calls for an agent, such as drift, a conflict or an open question. `blue` is the engine. `cyan` is what the project owns, such as its plans, its `PROJECT.md` and its conventions. `mint` means "holds true", such as stamped, covered or checked, and never marks an owner. `ink` is structure and the user.
- **What lies outside the project is drawn in dashed ink.**
- **Form is state.** A wrong or removed thing is struck through and faded, in ink. No red stands in a figure.
- **A figure shows Rusu at work once.** It holds no pair of a project without Rusu and with it, as the `MEMORY.md` of the website holds for the website. A contrast is drawn only where the manual being explained argues by it. A path of steps that ends at the first case nobody foresaw, beside a described world that does not, is the lesson of "a manual is a box". A squash that loses a stamped commit, or a copied fact that goes stale, is how a manual argues from what goes wrong.
- **A recurring thing has one drawing.** An agent, a file, a plan tree and every other thing that recurs is drawn by the kit of [figure-kit/](../plans/docs/site/figure-kit/README.md). A figure never draws its own version.
- **A figure uses the brand tokens only, and follows the theme switch.** No token is added for a figure.

### Motion

- **A figure plays its story once, as it enters the window.** It then rests in its finished state.
- **A figure builds up from nothing.** A part appears at its step, and a part that has not appeared yet is absent, never a faint ghost. A slideshow of highlights over a drawing that stands from the start is a fault.
- **The content does the work, not only the agent.** A line is typed in, a file travels from its source to its place, a diff shows its lines, a marker flips, a sentence is struck and rewritten. A figure in which only a dot moves over still cards is a fault.
- **Outcomes that exclude each other are alternatives.** They show one at a time and are never lit together.
- **The rest state shows the story finished.** What was stale is clean, and what was stamped shows its new stamp.
- **A figure stays alive at rest, with a loop that repeats its lesson,** at the scale of the sections of the website. An agent keeps walking its route or circling, light flows along what was drawn, and the content acts again. A figure that goes still after its story is a fault, and so is an agent that only bobs a few pixels.
- **An agent travels.** It is one actor that moves along its path from step to step, with its tail. A step is never only a change of opacity. A flow shows its direction.
- **An agent leaves a tail behind it, never a line under it.** Its route is never drawn, whole or in part, for the agent to walk on. The user found that the whole line "looks like a very strange shape of a path", and wants it "like a tail behind the agent".
- **Structure keeps its place once it is drawn.** What moves at rest is an agent, the light, the content that repeats the lesson, and a mark of the brand that drifts as it does on the website.
- **A figure plays only while it is in view,** and pauses when it leaves.
- **The easings and durations are those of the website,** shared through `packages/ui` and never copied.
- **A figure that tells a sequence has a step rail under it.** The rail numbers the steps and has previous, next and replay. The arrow keys step while it has focus. Choosing a step builds the figure up to that step. The rail is crafted to the level of the prompt and the terminal of the website, never a row of generic buttons. Figures in turns and figures in a story have no rail under them, because their turn or their timeline takes its place, as [turns.md](../plans/docs/site/figure-kit/turns.md) and [story.md](../plans/docs/site/figure-kit/story.md) hold.
- **The narrated line stands directly under the drawing, inside the stage,** as the log of the hero of the website stands under its mark. It is one line in JetBrains Mono, in the voice of that log. It never wraps at the width of a desktop. With no step chosen it names the whole figure. It follows the drawing: the line of a step appears when its agent arrives, and the line and the drawing name the same agent at the same moment, on a replay too. A figure may hide its narrated line, and a screen reader still hears it. The figures of For humans and of Ideas hide it, because the user said "in all this time I have not looked at a single sentence. And a user will not either".
- **The stage, the step rail and the narrated line are part of the kit** of [figure-kit/](../plans/docs/site/figure-kit/README.md), and a figure never builds its own.
- **A page may open with one larger living moment,** at the bar of the hero of the website. Everything exact stays a figure in SVG.

### Reading a figure

- **A figure is SVG with live text, rendered on the server in its finished state.** It is read in full without a script.
- **With reduced motion or without a script, the finished state stands,** and a step rail jumps between steps.
- **A phone gets a composition of its own.** Below the width `xl` a figure is drawn a second time, tall. It is never the wide figure scaled down or scrolled sideways. Its text is never smaller than 12 pixels on a phone 390 pixels wide. On a phone, readable text wins over fitting the figure in the screen, so a figure may stand taller than the screen.
- **A figure exposes one short description.** The steps of its rail are a list, and the narrated line is announced politely.

## Review list

Before a page or a part of the docs is done, check these.

- The prose holds its narrow column, and nothing competes with it.
- The reader can tell where the page stands and, on a page for agents, which section of the page they are in.
- A page of a part ends with previous and next.
- The Markdown of the page is served at its address with `.md` and to an agent at its plain address, and a page for agents offers it to be copied.
- A new page is a Markdown file with a title on its first line, in the right place in the order.
- Every colour is a token, and no decoration stands in the reading path of a page for agents.
- A figure meets the bar of the website, draws what recurs with the kit, and keeps colour for ownership and form for state.
- A figure teaches one idea, stands on its stage with depth, and stays alive at rest, judged in the light theme first, playing and at rest, at 1440 and at 390 pixels wide.
- A figure builds up from nothing, lets its content act, keeps everything inside the stage, and rests on its story finished with a loop that repeats its lesson. Its narrated line names the agent the drawing shows, when it arrives.
- A page for a person meets what the plans of its part hold of every page.
- A figure reads in full in its finished state, with reduced motion and without a script.
- The page holds at a phone width without scrolling sideways.
- Landmarks, current markers, names of controls and focus hold up.
