# Hero proposals

## What & why

The user wants to compare other heroes with the hero of the home page before keeping one. A hero is judged by how it moves, so a still picture of each is not enough to choose from. This plan holds the proposals and the pages that show them. The home page and its current hero are held by [app.md](app.md), and what the hero says by [pages.md](pages.md).

## Approach

The proposals are built in code with no design in Paper, because the user waived the design step for them. They are alternatives, and none of them is chosen. The home page keeps its current hero until the user chooses.

### The pages

`/heroes` lists the proposals as cards, each with its number, its name, its idea and a link to open it. `/heroes/<slug>` shows one proposal in place of the first screen of the home page, followed by "What the project holds". Every page of the proposals is built ahead of time, is kept out of search engines and has no footer. An unknown slug shows the page not found. The sitemap and the navigation of the site leave the proposals out.

A switch floats at the bottom centre of every page of the proposals. It leads to the list, to the current home page and to each proposal, and marks the open page in ink. It scrolls sideways when it is wider than the screen.

### What every proposal shares

Each hero fills the first screen and starts behind the header, like the current hero. It holds the headline "The project engine for agents" with "for agents" stressed, and the prompt with Install and Docs below it. Its text rises in on load.

The motion of a proposal is drawn on a canvas, hidden from assistive technology. The canvas draws only while it is in view, at a pixel ratio of at most two. The pointer and presses are read from the whole hero section, and a press on a link, a button or code is left to that element. For a reader who asked for reduced motion, the scene is advanced ten seconds and drawn once, then holds still.

The marks are drawn by the site itself from the geometry of the mark of Rusu: a ring of overlapping ellipses, each clipped under the one before it, filled with a sweep of a tone and a soft white glow. A mark may also be drawn as outlines and as echoes of smaller outlines inside each lobe. The tones are mixed from the brand tokens, and the dark theme takes the dark values of the tokens. A mark that moves to a form with one lobe more starts the new lobe where the first lobe stands, and the lobes spread apart until they stand evenly. Any other change in the number of lobes folds the first mark small, swaps it, and unfolds the second.

### The proposals

- **Agents shape the living mark**, labelled "The merged story" in the switch, merges the next two. One large mark hovers beside the headline above a soft shadow and turns slowly. Agents, coral dots with a trail, fly in from the edge, circle one lobe, and fly out again with a ripple. While an agent works, its lobe moves out and glows. Each agent takes the mark at most one step further, and only after the last step has finished. The steps first climb a fixed ladder from two bare rings past the mark of Rusu to a full bloom of eight lobes. Ten layers then grow around it one at a time. Each layer is the same bloom, filled, in a tone of its own, 1.3 times larger than the one inside it and turned a sixteenth of a turn further. As a layer grows the view zooms out, so the newest layer takes the place of the outermost on the page, the layers inside it shrink toward the centre, and one smaller than five pixels is no longer drawn. The mark and its shadow also grow on the page, by about a fifth across the ten layers. The agents work on the lobes of the outermost layer, and each layer lets one more agent come at once and makes them arrive sooner. After the last layer the mark holds for five seconds. The step after it seeds the next project: no agent arrives any more and those present fade, the layered mark swells and fades while two bare rings grow from its centre, and the ladder starts over from them with no agents. A short log under the mark names each agent by three hex symbols and what it did, and shows the last three lines. Below `lg` the mark stands above the headline and the log is hidden.
- **The living mark** is the same large mark beside the headline, with no agents. It starts as the mark of Rusu, holds each form for three seconds, and then moves over two seconds to another form. The next form is chosen from a curated list or made up at random, and is never alike to the current form. A press skips the rest of the hold.
- **Agents come and go** is the story of the first proposal, with a smaller mark at the centre of the page between the headline above and the prompt below. Its log stands under the prompt.
- **Every init grows a project** grows marks around the headline, each a different member of one seeded family, in one of several tones. A new mark unfolds every 1.3 seconds, faster at first, on open ground away from the text, with its folder and `rusu init` written under it for two seconds. At most fifteen stand at once, and the oldest wilts when a new one comes. A mark near the pointer grows a little and spins faster. A click anywhere plants a mark there, as a line at the bottom of the hero says.
- **Projects all the way down** flies endlessly through the mark of Rusu nested in its own open centre, each level turned against the one before, inside a circle that fades into the ground at its rim. The deeper levels lean further toward the pointer. The headline stands above the circle and the prompt below it.

## Steps

- [x] Build the proposals, their list and the switch between them.
- [ ] The user chooses a proposal or keeps the current hero.

## Open threads

No open threads yet.
