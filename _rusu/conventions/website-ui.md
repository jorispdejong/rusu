# Website UI

This guide holds the character of `apps/website`, the public site of Rusu. It describes what makes a page of the site right, so it stays true when a single part is redesigned. Read [paper.md](paper.md) for how a change is designed, and [workspace.md](workspace.md) for how colour and type reach the code.

The site tells a person who has just heard of Rusu what it is, and gets Rusu into their project. Its reader decides in a few seconds whether Rusu is for them.

## Where the facts live

This guide states what holds for every page. Three other places hold the rest, and each binds the site.

- **The brand** is in [brand/system.md](../plans/brand/system.md): the palette, the typefaces, the voice and the graphic language. Its values are the tokens.
- **What the user has rejected** is in the `MEMORY.md` of [the brand](../plans/brand/MEMORY.md) and of [the website](../plans/website/MEMORY.md). Read both before you design or change a page. A direction that looks fresh may be one the user already turned down.
- **What each page holds** is in the plans under [website/](../plans/website/README.md).

## Character

The site is the site of a product. It is not an editorial, not a gallery and not a manual.

- **It says little.** The figures and the structure of a page carry it. A paragraph is short. A subtitle, a tagline or a small note that a section works without is left out.
- **It is uncrowded.** A section holds one idea, with few elements and much empty space. Empty space is not unfinished.
- **It is grown-up.** Nothing reads as made for children.
- **It has real colour.** The palette is used, and a page is never reduced to ink, ground and one accent.
- **It shows Rusu at work once.** A section that explains Rusu never sets a picture without Rusu beside one with it.
- **Every claim is true to the repository.** No page shows a customer, a testimonial, a number, another company's logo or a feature Rusu does not have.

## Colour

Every colour is a brand token, named by what it is.

- `ground` is the page. The site is mostly page.
- `ink` carries headlines and text.
- `blue` carries the small label above a headline and the part of a headline that is stressed.
- `coral` is for actions, and is kept to a small warm touch. A page holds few coral things.
- `mint` and `cyan` make the large soft pools of light. `mint`, `cyan` and `blue` make the gradients behind a figure.
- `surface` lifts a box or a card off the page, such as the prompt or a terminal window.
- `night` is the ground of a block of code, the colour of a shadow and the text on a coral button. It stays dark in both themes. White on coral has a contrast of 2.8, too low to read.
- `white` carries text on `night` and on a card in the blue gradient, where ink would not hold its contrast. It stays white in both themes.
- **No section, band or panel stands on a dark ground in the light theme,** except a block of code.

The site has a light and a dark theme, and a switch in the header moves between them. The dark theme is the same page with the dark values of the tokens. A part that does not hold in those values, such as the blue gradient of a card or a line drawing in ink, takes the `dark:` variant of Tailwind, still with tokens.

## Type

- **Sora sets headlines in Medium.** Large headlines are set tight.
- **The name "rusu" is never typed in a typeface.** It is the drawn [wordmark](../plans/brand/logo/wordmark.md), placed through the `Wordmark` of [ui.md](../plans/workspace/ui.md).
- **Manrope sets everything else:** sentences, links and labels.
- **JetBrains Mono sets what a person types or copies:** a prompt, a command, a path.
- **Body text, small text and labels have fixed sizes, set by the brand. The size of a headline is free per page.**
- A label above a headline is in the label size, in capitals and widely spaced. The capitals come from the styling, never from the text itself.
- A headline is a short statement. It may break into two lines that each stand alone.

## Structure of a page

- **A page is a sequence of sections, each with one idea.** A section opens with its label and headline, and its figure carries the idea.
- **Two sections that follow each other never both stand in a card.** A section in a rounded panel is followed by one on the open page.
- **The header and the footer are each built once and shared.** A page holds only what stands between them.
- **The header stays at the top of the window while a page scrolls.** At a phone width its links fold into a menu that opens over the whole page.
- **One content edge runs down the page.** The header, the sections and the footer align to it.
- **The main action of the site is the prompt a person gives their agent,** with a button that copies it. Install and Docs stand beside it as text links and never replace it.

## The mark

- Every still mark is a file drawn by the scripts of `packages/brand`, at its own proportions. The mark of Rusu is a file of the kit. A project's mark is a file of the kit or of the explorations of the logo.
- The still mark of Rusu on both sites, in the logo and as the icon of the site, is `mark-clear.svg` of the kit. Its corners between the bends are left open, because the user wanted them transparent in the dark theme. `mark.svg` fills them with a light tint.
- A mark that changes form as it moves is drawn on a canvas from the geometry of the mark of Rusu, with the shared code in `packages/ui/src/mark` and `packages/ui/src/scene`. Each site has a scene of its own: the website in the hero of its home page, the docs on their first page. The scene of the docs is a variation on that of the website, with a theme of its own throughout, because the user said "I don't want the exact same, but make it different".
- Marks that stand around text draw less attention than the text, through their size and their line.
- A project's mark may differ in shape, colour and line. The mark of Rusu itself does not.

## Links and actions

- A link that stays in the site and leads onward carries an arrow pointing right.
- A link that opens a new tab carries an arrow pointing up and to the right, and says so to a screen reader. Docs is such a link.
- A button that copies says "Copy". Once it has copied, it confirms in place, and a short note beside it says where the text goes next, such as to the agent or the terminal.

## Motion

The site moves. Motion makes a page feel alive and leads the eye through a section. It carries nothing that the still page lacks.

- **A page arrives.** The opening of a page rises in as it loads. A section rises in once as it enters the window, its parts one after another, and stays put when the reader scrolls back.
- **A figure may play out what it shows,** once, as it comes into view, such as a line drawn along its path or a command typed.
- **What stands around the text moves slowly and on its own.** Marks drift, pools of light breathe, a mark turns and a gradient flows. It is slow enough to draw less attention than the text.
- **A hover or a press answers.** An arrow moves the way it points, a card lifts, a link in the header or footer underlines, and a button presses in.
- **Every motion has a still state.** For a reader who asked for reduced motion, every part stands in its place at once and nothing loops. A part that waits to rise in never stays hidden from a browser that runs no script.

## Responsive behavior

The boards show the desktop width. The narrow widths are not designed yet, and these properties hold for them.

- A page never scrolls sideways. A wide thing, such as a command, scrolls inside its own frame.
- Columns collapse to one, with the headline first and its figure after.
- Display type and spacing step down, and their proportions hold.
- A figure that only reads side by side is redrawn for a narrow width or left out there. It is never shrunk until it is unreadable.

## Accessibility

- A page has one top-level heading, and headings descend in order.
- Text holds strong contrast against what is behind it. Text over a pool of light or a gradient is checked there, not on the plain ground.
- Every link and button shows a visible focus ring to a keyboard reader.
- A figure exposes one short description of what it shows. Its decorative parts, and every decorative mark, are hidden from assistive technology.
- The current page is marked as current in the header.

## Voice

The voice of the brand is warm and forward-looking, and concrete at the end of every thought.

- Copy is short and specific. It holds no hype, no superlative and no exclamation mark.
- The reader is "you". The subject is their project and their agent.
- A light joke is welcome where the page is otherwise dry, as on the install page.
- A command, a path and a prompt are written exactly as a person types them.

## Review list

Before a page of the website is done, check these.

- The page reads as the site of a product.
- Each section holds one idea, and nothing in it could be left out.
- No direction in either `MEMORY.md` has come back.
- Every colour is a token, coral is kept to actions, and no section is dark in the light theme.
- The page holds in the dark theme, with text in strong contrast.
- Headlines are Sora Medium, text is Manrope, what is typed or copied is JetBrains Mono, and the name "rusu" is the drawn wordmark.
- No two sections in a row stand in a card.
- The prompt is the main action, with Install and Docs beside it.
- Every still mark is a file drawn by the scripts of `packages/brand`, and the mark of Rusu is a file of the kit.
- Every claim is true to the repository.
- A link that opens a new tab shows it and says so.
- With reduced motion, every part of the page stands still in its place.
- The page holds at a phone width without scrolling sideways.
- Headings descend in order, focus is visible, and decoration is hidden from assistive technology.
