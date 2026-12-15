# First page

## What & why

A person sends their agent to `docs.rusu.app`, and a person opens the same address from the website. The two need different parts of the docs. This plan holds the page at `/`, which sends each to their own part. The user asked for "a very simple page that shows the split between agents and humans", and for it to be "easy and cheap to read for an agent".

## Approach

The page asks one question, "Are you an agent or a human?", above two panels that are its answers. Each panel is one link. "I'm an agent" leads to `/for-agents` and says "Text you can act on." "I'm a human" leads to `/for-humans` and says "Visuals that show how Rusu works." The page stands in no part, so it has the header and no tree of pages. It does not name Miscellaneous.

Each panel shows what its part is made of. The panel for an agent shows the opening of the page Install as plain Markdown, which fades out. The panel for a human shows the mark that agents shape, as the hero of the website does, on a soft gradient of the brand. It is the `LivingMark` of [living-mark.md](../../workspace/living-mark.md), without the log, because the panel has its own text under the mark. The agents fly in from the edge of the panel and pass behind its text. The panels stand side by side from the width `md` and are stacked below it. The question and the panels rise in as the page loads, and a panel lifts under the pointer.

### What an agent reads

An agent is answered with the Markdown of the page and not with the page itself, as [markdown.md](../for-agents/markdown.md) holds. That Markdown is `content/index.md`. It is written for an agent alone and stays a few lines long, because every agent that is sent to the docs pays for it. It says in one sentence what Rusu does, and then leads to Install, to the top of For agents and to For humans. It links to the pages for agents at their Markdown addresses, so any tool that follows a link gets Markdown.

An agent whose tool takes the rendered page reads the question and the two links. The Markdown in the panel is decoration and would read as a page cut short. So its text stands in the stylesheet and not in the HTML, and the picture of a panel is hidden from assistive technology. The answer of a panel stands before its picture in the HTML.

## Steps

- [x] Design the page at a desktop and a phone width, with the user's yes.
- [x] Build the page and its Markdown.

## Open threads

No open threads yet.
