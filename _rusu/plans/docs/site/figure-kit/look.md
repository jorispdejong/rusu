# Look

## What & why

Drawings made separately differ in their type, their colours and their shadows. A reader takes such a difference for a meaning. This plan holds what every drawing of the kit shares. The drawings are held by [drawings/](drawings/README.md).

## Approach

### Text

Text in a figure is of one of these kinds.

- **A title** is in Sora.
- **A name** is in Manrope, semibold.
- **A note** is in Manrope, in faded ink.
- **A path,** such as a file, a folder or a plan, is in JetBrains Mono, semibold. Its kind is `path`.
- **A label or a line of code** is in JetBrains Mono at its regular weight. Its kind is `mono`.
- **A label of a band** is in small, widely spaced capitals.

The name of a file, a folder or a command is set as it is typed and keeps its own case. Text is set at 13.5 units or more. So it keeps the smallest size that [docs-ui.md](../../../../conventions/docs-ui.md) sets for a phone. The one exception is the name tag of an actor, which [agent.md](agent.md) holds.

The width of a text is worked out from its characters and its size. In JetBrains Mono every character has the same width. In Manrope each character has a width of its own, measured at the medium weight. A character without a measured width counts as an average one.

### Owners

An owner gives a drawing its colour. The owner is the agent, the engine, the project or the user. A drawing may also lie outside the project. How each is drawn is held by [docs-ui.md](../../../../conventions/docs-ui.md).

### Depth

A form has depth. It casts a soft shadow in `night`. Its surfaces carry the gradients of its owner colour and a light sheen. The light and the dark theme each set their own strength for the shadow, the pools, the glow and the fading of a past step.

### Moving into place

A drawing waits for a delay given in milliseconds, and then moves into place. It moves in one of these ways, each with the easing `settle`.

- **Draw.** A line draws itself along its length over a second.
- **Appear.** A part rises 8 pixels into place as it fades in.
- **Fade.** A part fades in.

## Steps

- [x] Build the text, the owners, the depth and the ways a drawing moves into place, in both themes.

## Open threads

No open threads yet.
