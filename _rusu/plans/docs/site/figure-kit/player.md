# Player

## What & why

A figure tells a story in steps, and a reader may stop it, step through it or never see it move. When each figure keeps its own timing, the line of a step appears before the agent that takes the step arrives. This plan holds the clock every figure runs on, and what a figure shows at each step. The narrated line and the rail, through which the reader sees the clock, are held by [frame.md](frame.md).

## Approach

A figure is in one of these phases.

- **Waiting** lasts until the story begins, 1.5 seconds after two fifths of the figure are in view. For a tall figure it is enough that the part in view is as high as three fifths of the screen. Waiting ends sooner when the reader chooses a step or Replay.
- **Story** plays every step once, and then moves to rest.
- **Chosen** holds the step the reader chose.
- **Rest** has no step chosen. The finished state stands and stays in motion.

The player keeps the step asked for apart from the step on show.

- **The target** is the step asked for. The actors walk to it, and the rail marks it.
- **The shown step** follows the target once every actor that has stops for the steps has settled, or after 4.2 seconds at most. The narrated line, the parts and every drawing hung on a step follow the shown step. So the line of a step appears when its agent arrives.

During the story the next step is asked for 2800 milliseconds after a step is shown.

Each story is counted. Replay begins a new story. So does choosing a step while the figure is at rest or its story has not begun. What a new story does to the agents and their arrivals is held by [agent.md](agent.md).

A figure without steps goes from waiting straight to rest. A story that would begin while its figure is out of view waits at its first step. It begins once two fifths of the figure are in view, by the same measure as the wait before a story. A click on a figure plays its story at once, because the reader asked for it. While a figure is out of view, its story and every animation inside it pause. Back in view, the story resumes at the step it left. A figure in turns that the reader has scrolled past stands finished instead, as [turns.md](turns.md) holds. With reduced motion a figure has no story and stands at rest. Turning reduced motion on stops a story that is playing. Turning it off resumes that story at the step it left.

### Moving between steps

- Choosing a step stops the story, and cancels one that has not begun. The chosen step stays, and the story then plays only on Replay.
- Next and Previous move one step and stop at either end. With no step chosen, Next goes to the first step and Previous to the last.
- The arrow keys move the same way. Home and End go to the first and the last step, and Escape returns to rest.
- Replay plays the story again from the first step. With reduced motion it chooses the first step.

### The entrance

The player marks itself as a reveal, in the way the `Reveal` of [ui.md](../../../workspace/ui.md) does. It marks itself shown once a fifth of it is in view. For a tall figure it is enough that the part in view is as high as three tenths of the screen. Until then the variant `waiting` holds each drawing where it starts, and the drawings that act wait. Without a script, with a script that failed to load or with reduced motion, every drawing stands in its finished state from the start. The ways a drawing moves into place are held by [look.md](look.md).

### Building up

A figure builds up from nothing. These means tie a drawing to the steps.

- **A part** wraps a drawing and names the steps the drawing belongs to. Before its first step the part is absent. On its steps it stands in full, and after them it stays, faded a little. A part may name a step from which it is gone, for outcomes that exclude each other. At rest every part stands, except one that names such a step. When a part appears, the drawings inside it play from their start. Without a script every part stands.
- **A gate** shows a drawing from a step, until a step or at given steps. At the other steps another drawing may stand in its place. Before the story a gate is closed, unless it opens from step zero. At rest and without a script a gate is closed, unless it opens at a step and stays open from there.
- **A dim** fades a drawing and turns it grey from a step, until a step or at given steps. So the rest of the figure stands out. Before the story nothing is dimmed. At rest a dim follows the rule of a gate.
- **A drawing hung on steps** plays afresh at each of them. It is absent at every other step and at rest.

At rest a figure repeats its lesson while it is in view. A drawing may play again at a fixed interval, or alternatives may show one at a time in turn. The alternatives are given as a list, with one item for each. They are absent while the figure shows a step.

## Steps

- [x] Build the player, its phases and its timing.
- [x] Let a figure build up from nothing, wait for its agent and repeat its lesson at rest.

## Open threads

No open threads yet.
