# Agent

## What & why

Nearly every figure shows an agent at work. An agent that only lights up beside a card shows no work, and a drawing that changes before the agent arrives shows the wrong cause. This plan holds the agent, the way it travels and what its arrival sets off. The steps it follows are held by [player.md](player.md).

## Approach

- **An agent** is a coral dot with a highlight, in a halo of the surface colour that casts a soft shadow, inside a coral glow. A subagent is the same at a smaller size.
- **An actor** is an agent that travels. It walks a route, which starts at a point and runs through stops along soft curves, and may end in an exit. Each step names the stop where the actor stands, or that it is absent. An actor with stops for the steps is absent until the first step, and enters then. Between steps it walks the legs in between, with a coral tail that fades behind it and a ripple where it lands. A step back walks the last leg back. A step further back makes it leave and enter again from the start. At rest it either walks its route in laps, leaving by the exit and coming back under the next name of its list, or stays at its rest stop. At a stop with an orbit it circles the centre of that orbit, and at any other stop it bobs. It may carry a name tag in JetBrains Mono, and a thread to the point that spawned it. The tag stands to the right, the left, above or below, set per actor or per stop. Where it would leave the canvas, it moves to the other side. The tag is drawn outside the fade at the edge of the canvas, and fades with the position of its agent, so a tag near the edge is never cut while its agent shows. Each actor has an id that is unique within its figure.
- **An arrival** is an actor landing at a stop. A drawing hung on an arrival plays again at each one, or swaps what it shows by the number of arrivals. What an agent does to the figure is shown this way.
    - With reduced motion an actor jumps to its stop, and it lands nowhere. So it counts the arrivals its story would have made by the shown step, worked out from its stops by a plain function. At rest that is the whole story, with the walk to its rest stop, or a full lap for an actor that walks laps. The wide and the tall composition each keep their own counts, because they hold the same actor on different routes.
    - A drawing hung on an arrival may carry a still drawing. Without a script, and with reduced motion once its arrival is counted, the still stands in its place, or the drawing itself in its finished state when it has no still. Every animation inside a still stands at its end. So a flash or a ping leaves nothing, and a check that pops in stands.

## Steps

- [x] Build the agent, the actor and its route.
- [x] Build the arrivals, with their still drawings.

## Open threads

- Choosing a step backwards leaves the counts of arrivals as they are.
