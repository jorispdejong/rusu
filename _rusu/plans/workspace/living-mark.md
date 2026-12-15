# Living mark

## What & why

The hero of the website shows a mark that agents shape, and it says at a glance what Rusu does. The first page of the docs shows the same mark to a person, as the user asked. Two copies of such a drawing would drift apart. This plan holds the one drawing both sites show. Where it stands is held by [app.md](../website/app.md) for the website and by [first-page.md](../docs/site/first-page.md) for the docs.

## Approach

`LivingMark` is an entry of `@rusu/ui`. A page gives it a size and a place through its class names, and may listen to the lines it reports. The mark fills about half of the canvas and stands a little above its middle, so the agents have room to fly in around it. A page gives it a canvas larger than the space the mark should fill.

Its code is in three folders of `packages/ui/src`. `scene/` is the canvas a drawing moves on. `mark/` is the mark and its tones, drawn on it. `living-mark/` is the story told with them.

The mark is drawn on a canvas, hidden from assistive technology, from the geometry of the mark of Rusu: a ring of overlapping ellipses, each clipped under the one before it, filled with a sweep of a tone and a soft white glow. A form of the mark may also be drawn as rings, the outlines of its loops. The tones are mixed from the brand tokens and are the same in both themes. In the dark theme the shadow under the mark is a glow of cyan. The canvas draws only while it is in view, at a pixel ratio of at most two, and reads no pointer and no press.

Agents, coral dots in a ring of the surface colour with a trail, fly in from the edge of the canvas, circle one lobe, and fly out again with a ripple. While an agent works, its lobe moves out and glows. Each agent takes the mark at most one step further, and only after the last step has finished. The steps first climb a fixed ladder of forms: two, three and four bare rings, the mark of Rusu, and filled marks of five, six, seven and eight lobes. A form with one lobe more starts the new lobe where the first lobe stands, and the lobes spread apart until they stand evenly.

Ten layers then grow around the bloom of eight lobes one at a time. Each layer is the same bloom, filled, in a tone of its own, 1.3 times larger than the one inside it and turned a sixteenth of a turn further. As a layer grows the view zooms out, so the newest layer takes the place of the outermost on the page, the layers inside it shrink toward the centre, and one smaller than five pixels is no longer drawn. The mark and its shadow also grow on the page, by about a fifth across the ten layers. The agents work on the lobes of the outermost layer, and each layer lets one more agent come at once and makes them arrive sooner. After the last layer the mark holds for five seconds. The step after it seeds the next project: no agent arrives any more and those present fade, the layered mark swells and fades while two bare rings grow from its centre, and the ladder starts over from them.

The mark reports what happens as lines of text, which a page may show or leave out. A line names an agent by three hex symbols and what it does: it joined and read the plans, it reached a milestone of a software project that grows, and it handed over, ready for the next. Each step of the ladder has a milestone of building the project, from scaffolding the repository to covering it with tests, and each layer has a milestone of scaling it, from splitting the app into services to shipping version 2. The step that seeds the next project reads that the agent started the next project.

For a reader who asked for reduced motion, no agent comes, the canvas shows the mark of Rusu, and the scene is advanced ten seconds and drawn, then holds still.

## Steps

- [x] Build the mark that agents shape.
- [x] Share it with the docs.

## Open threads

No open threads yet.
