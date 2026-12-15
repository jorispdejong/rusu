# Look

## What & why

Drawings made apart differ in their type, their colours and their shadows, and a reader takes the difference for a meaning. This plan holds what every drawing of the kit shares. The drawings are held by [drawings.md](drawings.md).

## Approach

### Text

Text in a figure takes one of a few kinds. A title is in Sora. A name is in Manrope, semibold. A note is in Manrope, in faded ink. A path, a file, a folder or a plan, is set as it is typed, in JetBrains Mono, semibold, in the kind `path`. A label of a band is in small, widely spaced capitals, and a name of a file, a folder or a command is never set in them. Text is set at 13.5 units or more, so it stays at 12 pixels or more on a screen 390 pixels wide or wider. The name tag of an actor is the one exception, at 12 units.

### Owners

An owner gives a drawing its colour, as [docs-ui.md](../../../../conventions/docs-ui.md) holds: an agent is coral, the engine blue, the project cyan, and the user ink. What lies outside the project is drawn in dashed ink and takes no colour of an owner.

### Depth

A form has depth. It casts a soft shadow in `night`, and its surfaces carry the gradients of its owner colour and a light sheen. The light and the dark theme each set their own strength for the shadow, the pools, the glow and the fading of a past step. The light theme is judged first.

### Moving into place

A drawing takes a delay in milliseconds, after which it moves into place. It does so in one of these ways, each with the easing `settle`.

- **Draw.** A line draws itself along its length over a second.
- **Appear.** A part rises 8 pixels into place as it fades in.
- **Fade.** A part fades in.

## Steps

- [x] Build the text, the owners, the depth and the ways a drawing moves into place, in both themes.

## Open threads

No open threads yet.
