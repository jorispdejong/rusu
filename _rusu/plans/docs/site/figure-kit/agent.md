# Agent

## What & why

Nearly every figure shows an agent at work. An agent that only lights up beside a card shows no work. A drawing that changes before the agent arrives shows the wrong cause. This plan holds the agent, the way it travels and what its arrival sets off. The steps it follows are held by [player.md](player.md).

## Approach

**An agent** is a coral dot with a highlight, inside a coral glow. A halo in the surface colour surrounds the dot and casts a soft shadow. A subagent looks the same at a smaller size.

### The actor

An actor is an agent that travels. Each actor has an id that is unique within its figure.

- **It walks a route.** A route starts at a point and runs through stops along soft curves. It may end in an exit.
- **Each step names a stop.** The actor stands at that stop during the step, or the step names it absent. An actor with stops for the steps is absent until the first step, and enters then.
- **Between steps it walks the legs in between.** A coral tail fades behind it, and a ripple shows where it lands. To the stop just before, it walks the last leg back. To an earlier stop, it leaves and enters again from the start.
- **At rest it walks its route in laps, or stays at its rest stop.** An actor in laps leaves by the exit when the route has one. It comes back under the next name of its list.
- **At a stop it stays in motion.** At a stop with an orbit it circles the centre of that orbit. At any other stop it bobs.
- **It may carry a thread** to the point that spawned it.

### The name tag

An actor may carry a name tag in JetBrains Mono. The tag stands to the right, to the left, above or below, set per actor or per stop. Where it would leave the canvas, it moves to the other side. A tag above or below also shifts sideways to stay on the canvas.

The tag is drawn outside the fade at the edge of the canvas, and fades with the position of its agent instead. So a tag near the edge is whole for as long as its agent shows.

### The arrival

An arrival is an actor landing at a stop. It is how a figure shows what an agent does. A drawing hung on an arrival plays again at each one, or swaps what it shows by the number of arrivals.

- **A new story starts the counts again.** The counts go back to nothing, and every actor goes back to its first lap and its first name.
- **Within a story the counts only grow.** A step back leaves them as they are, and an actor that walks back to a stop is counted there again.
- **With reduced motion the arrivals are worked out.** An actor then jumps to its stop without landing. So it counts the arrivals its story would have made by the shown step. At rest that is the whole story and the walk to its rest stop, or a full lap for an actor that walks laps. The wide and the tall composition each keep their own counts, because they hold the same actor on different routes.
- **Only the actor on the screen walks.** A figure holds each actor twice, once per composition. The hidden one lands nowhere and counts as settled. So an arrival is counted once, and the figure waits only for actors the reader sees.
- **A drawing hung on an arrival may carry a still drawing.** The still takes its place without a script, and with reduced motion once the arrival is counted. A drawing without a still stands there itself, in its finished state. Every animation inside a still stands at its end. So a flash or a ping leaves nothing, and a check that pops in stands.

## Steps

- [x] Build the agent, the actor and its route.
- [x] Build the arrivals, with their still drawings.

## Open threads

No open threads yet.
