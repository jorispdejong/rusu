# Home page

## What & why

The home page carries what Rusu is through its figures, and a figure has to hold at every width, in both themes and for a reader who sees none of it. This plan holds how the sections of the home page are laid out and how their figures play. What each section says is held by [pages.md](pages.md), and the moving mark of the hero by [hero-mark.md](hero-mark.md).

## Approach

The home page renders the hero, "What the project holds", "How it works", "In the box" and the closing section, then the footer.

- **The hero** fills the first screen and is at least 680 pixels tall. It starts behind the header, so its light runs under the bar, and its content stands at the middle of the window's height. From the width `lg` up, the headline and the prompt stand on the left and one large mark on the right. Below `lg`, the mark stands above them and they are centred. The headline breaks into "The project", "engine" and the stressed "for agents", which rise in one after another, then the prompt with its links. The mark hovers above a soft shadow and a pool of mint, bobs a little, breathes and turns slowly. Agents work on it, as [hero-mark.md](hero-mark.md) holds.
- **What the project holds** and **How it works** lay their figures out at fixed points from the width `xl` up, scaled to 0.87 below 1440 pixels. Below `xl`, the parts of a figure stack, and its connecting lines and threads are left out. The figure of "How it works" is one image for a screen reader, with a short description of what it shows.
- **What the project holds** raises its label, headline and text in turn. In its figure the opened mark turns and grows into place, the leader lines draw themselves to their dots, and the four parts rise in turn. An agent, a dot in a ring of the surface colour, travels along each of the three paths into the mark and fades, in a loop of nine seconds, three seconds after the one before.
- **How it works** plays its terminal as it comes into view: in each line the folder appears and `rusu init` is typed, then the thread of that project draws itself and its mark springs into place. The lines follow each other 450 milliseconds apart. The cursor of the last line blinks, and the marks drift.
- **In the box** shows the commands of the binary in a block of code that scrolls inside its frame. Its three cards rise in turn and lift on hover, and the line marks in two of them turn once in three minutes.
- **The closing section** rises in with its card, its headline and its prompt. It shows the mark of Rusu, cropped by its card and slowly growing and shrinking, only from the width `xl` up.

Every mark and every line of a figure is hidden from assistive technology.

### The dark theme

Most of a page changes with the values of the tokens alone. A few parts take the `dark:` variant.

- The blue gradient of the card of the engine in "In the box" and of the card of the closing section is mixed toward surface, so each card is a dark surface with a low glow of blue and cyan rather than a blue panel. The label of the engine card is cyan, and a link of the closing card fades its white on hover in place of turning mint.
- These two cards and the terminal of "How it works" take a faint edge of ink at 10%, because a shadow does not show on the dark ground.

## Steps

- [x] Build the home page from its design.
- [x] Let the hero fill the first screen, with the mark that agents shape beside the headline.

## Open threads

No open threads yet.
