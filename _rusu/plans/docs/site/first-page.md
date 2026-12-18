# First page

## What & why

A person sends their agent to `docs.rusu.app`, and a person opens the same address from the website. The two need different parts of the docs. This plan holds the page at `/`, which sends each to their own part. The user asked for "a very simple page that shows the split between agents and humans", and for it to be "easy and cheap to read for an agent".

## Approach

The page asks one question, "Are you agent or are you human?", above two panels that are its answers. A small line under the question says "Or are you dancer?". The user asked for both as a nod to the song Human by The Killers, so every missing "a" or "an" on the page is meant. The line links to the song on YouTube in a new tab. It reads as plain text until the pointer or the keyboard focus is on it, and then shows an underline and the arrow of an outside link. The user wants the link to be a find and not obvious, so a touch screen shows no sign of it. The Markdown for an agent leaves the line out. Each panel is one link. "I'm agent" leads to `/for-agents` and says "Text you can act on." "I'm human" leads to `/for-humans` and says "Visuals that show how Rusu works." The page stands in no part, so it has the header and no tree of pages. It does not name Ideas.

Each panel shows what its part is made of. The panel for an agent shows the opening of the page Install the command as plain Markdown, which fades out. The panel for a human shows a mark that agents take apart, on a soft gradient of the brand. The panels stand side by side from the width `md` and are stacked below it. The question and the panels rise in as the page loads, and a panel lifts under the pointer.

### The mark in the panel for a human

The hero of the website shows agents that build a mark up. The docs show how the thing works inside, so here the agents take a mark apart. The user asked for a variation with a different theme throughout, so nothing but the coral agents and the drawing of the mark is shared with the hero. The shared drawing is held by [moving-mark.md](../../workspace/moving-mark.md).

A round starts with a whole, filled mark. One agent flies to each lobe and pulls it out. As a lobe comes out it opens from a solid shape into fine contour lines, and faint rings show the place it came from. When every lobe is out, the parts rearrange into the next form. Agents then push them back one by one, and each lobe turns solid again. The whole mark that stands at the end starts the next round. A round takes about sixteen seconds.

The forms have three, four, five and six slim lobes, and the round after six lobes goes back to three. Their tones run from deep teal to mint, where the hero runs through blue. The mark turns slowly against the clock and has no shadow. The agents pass behind the text of the panel. A reader who asked for reduced motion sees the mark with three lobes, taken apart and still.

`opening-timeline.ts` holds when each thing happens, and its tests hold that one round runs into the next and that each agent moves with its lobe. `opening-scene.ts` draws the moment.

### What an agent reads

An agent is answered with the Markdown of the page and not with the page itself, as [markdown.md](../for-agents/markdown.md) holds. That Markdown is `content/index.md`. It is written for an agent alone and stays a few lines long, because every agent that is sent to the docs pays for it. It says in one sentence what Rusu does, and then leads an agent to the top of For agents and a human to For humans. It leads to no page below the top, because what the project holds decides which page an agent needs. It links to For agents at its Markdown address, so any tool that follows the link gets Markdown.

An agent whose tool takes the rendered page reads the question and the two links. The Markdown in the panel is decoration and would read as a page cut short. So its text stands in the stylesheet and not in the HTML, and the picture of a panel is hidden from assistive technology. The answer of a panel stands before its picture in the HTML.

## Steps

- [x] Design the page at a desktop and a phone width, with the user's yes.
- [x] Build the page and its Markdown.

## Open threads

No open threads yet.
