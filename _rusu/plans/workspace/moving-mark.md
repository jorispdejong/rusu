# Moving mark

## What & why

Both sites show a mark that agents work on, each with a story of its own. The user wanted the docs to be a variation with a different theme throughout, and not the same animation twice. What the two share is how a mark is drawn and moved, and two copies of that would drift apart. This plan holds the shared drawing. The stories are held by [hero-mark.md](../website/hero-mark.md) for the hero of the website and by [opening-mark.md](../docs/site/opening-mark.md) for the first page of the docs.

## Approach

The drawing is in two folders of `packages/ui/src`, and each of their files that a site needs is an entry of `@rusu/ui`. `scene/` is the canvas a drawing moves on. `mark/` is the mark, its forms and its tones. A site writes a scene with them and gives it to `SceneCanvas`.

The mark is drawn from the geometry of the mark of Rusu: a ring of overlapping ellipses, each clipped under the one before it. A mark is drawn in one of three ways. Filled, a lobe has a sweep of a tone and a soft white glow. As rings, only the outlines of its loops show. As contours, a lobe is its outline and fine lines that repeat the edge of the lobe that covers it. A form blends into the next one, and a form with one lobe more starts the new lobe where the first lobe stands. The tones are mixed from the brand tokens and are the same in both themes.

The canvas is hidden from assistive technology, draws only while it is in view, at a pixel ratio of at most two. On a device that stays below 45 frames a second for 60 frames in a row, the ratio drops to 1.25 and stays there, because the painting then takes the time the rest of the page needs. The canvas reads no pointer and no press. A scene may report lines of text, which a page may show or leave out. For a reader who asked for reduced motion, the scene is drawn once and holds still.

## Steps

- [x] Build the drawing of the mark.
- [x] Share it between the two sites.

## Open threads

No open threads yet.
