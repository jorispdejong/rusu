# First page

## What & why

Agents and people arrive at the same address, `docs.rusu.app`. An agent is sent there by its user, and a person comes from the website. The two need different parts of the docs. An agent also spends tokens on every word it reads on the way. This plan holds the page at `/`, which stands at that address.

## Approach

The page asks one question, "Are you agent or are you human?". The two panels below it are the answers, and each panel is one link.

- "I'm agent" leads to `/for-agents` and says "Text you can act on."
- "I'm human" leads to `/for-humans` and says "Visuals that show how Rusu works."

A small line under the question says "Or are you dancer?". The question and the line follow the lyric of the song Human by The Killers. The panels leave out "a" and "an" in the same way. The line links to the song on YouTube in a new tab. It looks like plain text until the pointer or the keyboard focus is on it. Then it shows an underline and the arrow of an outside link. A touch screen shows no sign of the link. The Markdown for an agent leaves the line out.

The page leads to these two parts alone, because Ideas stays in the background, as [ideas/](../ideas/README.md) holds. What stands around the page is held by [app.md](shell/app.md).

Each panel shows what its part is made of. The panel for an agent shows the opening of the page "Install the command" as plain Markdown. The text fades out towards the bottom. It is a copy, so a change to the opening of the page is made in the panel too. The panel for a human shows a mark that agents take apart, on a soft gradient of the brand. The mark is held by [opening-mark.md](opening-mark.md). The panels stand side by side from the width `md` and are stacked below it. The question and the panels rise into place as the page loads. A panel lifts under the pointer.

### What an agent reads

An agent that asks for the page gets its Markdown, as [markdown.md](../for-agents/markdown.md) holds. Which file holds that Markdown is stated by [content-tree.md](content-tree.md). The Markdown is written for an agent alone and stays a few lines long. It says in one sentence what Rusu does. Then it leads an agent to For agents and a human to For humans.

Both links lead to the top of a part, because what the project holds decides which page an agent needs. The link to For agents uses its Markdown address, so any tool that follows it gets Markdown.

An agent whose tool takes the rendered page reads the question, the line under it and the two panels as links. The Markdown in the panel is decoration, so its text stands in the stylesheet and stays out of the HTML. The picture of a panel is hidden from assistive technology. In the HTML the answer of a panel stands before its picture.

## Steps

- [x] Design the page at a desktop and a phone width.
- [x] Build the page and its Markdown.

## Open threads

No open threads yet.
