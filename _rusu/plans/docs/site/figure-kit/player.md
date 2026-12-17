# Player

## What & why

A figure tells a story in steps, and a reader may stop it, step through it or never see it move. Timed per figure, the line of a step appears before the agent that takes it arrives. This plan holds the one clock of a figure and what it shows at each step. What the reader sees of it, the narrated line and the rail, is held by [frame.md](frame.md).

## Approach

A figure is in one of these phases.

- **Waiting** holds until the story begins, 1.5 seconds after two fifths of the figure are in view. For a figure taller than the screen, three fifths of the screen's height in view is enough.
- **Story** plays every step once, and then moves to rest.
- **Chosen** holds the step the reader chose.
- **Rest** has no step chosen. The finished state stands and keeps living.

The player holds two steps. The target is the step asked for. The actors walk to it, and the rail marks it. The shown step follows the target once every actor that has stops for the steps has settled, or after 4.2 seconds at most. The narrated line, the parts and every drawing hung on a step follow the shown step. So the line of a step appears when its agent arrives, never before. During the story the next step is asked for 2800 milliseconds after a step is shown.

Each story is counted. Replay, or choosing a step from rest or before the story has begun, begins a new story. The counts of arrivals go back to nothing, and every actor goes back to its first lap and its first name.

A figure without steps goes from waiting straight to rest. While a figure is out of view, its story and every animation inside it pause, and the story resumes at the step it left. With reduced motion a figure has no story and stands at rest. Which step comes next, the timing of the story and the state of a part are worked out by plain functions that take the clock or the step as an argument.

### The entrance

The player marks itself as a reveal, in the way the `Reveal` of [ui.md](../../../workspace/ui.md) does, and marks itself shown once a fifth of it is in view. Until then the variant `waiting` holds each drawing where it starts, and the drawings that act wait. Without a script, with a script that failed to load or with reduced motion, every drawing stands in its finished state from the start. The ways a drawing moves into place are held by [look.md](look.md).

### Steps

A figure names its steps, at most twelve. A figure with more fails the build. Each step is one line of text, and may name the agent that takes it.

A figure builds up from nothing. A drawing is wrapped in a part that names the steps it belongs to. Before its first step the part is absent. On its steps it stands in full, and after them it stays, faded a little. A part may name a step from which it is gone, for outcomes that exclude each other. At rest every part stands, except one that is gone. When a part appears, the drawings inside it play from their start. Without a script nothing is hidden.

A gate on the steps shows a drawing from a step, until a step or at given steps. At the other steps another drawing stands in its place. A dim on the steps fades a drawing and turns it grey from a step, until a step or at given steps. So the rest of the figure stands out. A drawing hung on steps plays afresh at each of them.

At rest a figure repeats its lesson. A drawing may play again at a fixed interval, or show alternatives one at a time in turn, while the figure rests in view.

## Steps

- [x] Build the player, its phases and its timing.
- [x] Let a figure build up from nothing, wait for its agent and repeat its lesson at rest.

## Open threads

No open threads yet.
