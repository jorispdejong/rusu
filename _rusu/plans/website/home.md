# Home page

## What & why

The home page carries what Rusu is through its figures. A figure has to hold at every width, in both themes and for a reader who sees none of it. This plan holds how the sections of the home page are laid out and how their figures play. What each section says is held by [pages.md](pages.md). The moving mark of the hero is held by [hero-mark.md](hero-mark.md).

## Approach

The home page renders the hero, "What the project holds", "How it works", "In the box" and the closing section, then the footer.

- **The hero** fills the first screen and is at least 680 pixels tall. It starts behind the header, so its light runs under the bar. Its content stands at the middle of the window's height. The [wordmark](../brand/logo/wordmark.md) leads it, by far the largest thing on the page, because a visitor has to see first what the product is called. The headline stands below the name at less than half of its height. Name and headline together are the top-level heading of the page, which a screen reader hears as "Rusu The project engine for agents". From the width `lg` up, the name, the headline and the prompt stand on the left and one large mark on the right. Below `lg`, they are centred and the mark stands below them, so the name comes first there too. The headline breaks into "The project engine" and the stressed "for agents". The name and the two lines rise in one after another. The prompt with its links rises in after them. The mark hovers above a soft shadow and a pool of mint that slowly grows and shrinks. It bobs a little, its lobes breathe, and it turns slowly. Agents work on it, as [hero-mark.md](hero-mark.md) holds.
- **What the project holds** and **How it works** lay their figures out at fixed points from the width `xl` up, scaled to 0.87 below 1440 pixels. Below `xl`, the parts of a figure stack. Its connecting lines and threads are left out there. The figure of "How it works" is one image for a screen reader, with a short description of what it shows.
- **What the project holds** raises its label, headline and text in turn. In its figure the opened mark turns and grows into place. The leader lines draw themselves to their dots, and the four parts rise in turn. An agent is a dot in a ring of the surface colour. One agent travels along each of the three paths into the mark and fades. Each loops every nine seconds, three seconds after the one before.
- **How it works** plays its terminal as it comes into view. In each line the folder appears and `rusu init` is typed. Then the thread of that project draws itself and its mark springs into place. The lines follow each other 450 milliseconds apart. The cursor of the last line blinks, and the marks drift.
- **In the box** shows the commands of the binary in a block of code that scrolls inside its frame. Its three cards rise in turn and lift on hover. The line marks in two of them turn once in three minutes. The blue card of the engine ends in cyan mixed with night, so its white text stays readable.
- **The closing section** rises in with its card, its headline and its prompt. From the width `xl` up it shows the mark of Rusu, cropped by its card and slowly growing and shrinking. Below `xl` its blue gradient ends darker, because the links stand over the end of it there.

Every mark and every line of a figure is hidden from assistive technology.

### The dark theme

These parts of the home page take the `dark:` variant.

- The blue gradient of the card of the engine in "In the box" and of the card of the closing section is mixed toward surface. So each card is a dark surface with a low glow of blue and cyan. The label of the engine card is cyan. A link of the closing card fades its white on hover, where in the light theme it turns mint.
- These two cards and the terminal of "How it works" take a faint edge of ink at 10%, because a shadow does not show on the dark ground.

## Steps

- [x] Build the home page from its design.
- [x] Let the hero fill the first screen, with the mark that agents shape beside the headline.

## Open threads

No open threads yet.
