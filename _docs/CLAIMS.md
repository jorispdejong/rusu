# A plan that is the work itself

[INSTRUCTIONS.md](INSTRUCTIONS.md) governs every plan. This manual holds what differs for a plan that describes no code.

## What such a plan is

The plan is one named concern worked over time. It can be something to understand, such as how a market works. It can be something to design, such as a process, an offer or a position. It can be something to do in the world, such as an experiment or a launch.

The plan `.md` file is the artifact itself: the research, the design, the argued position. Nothing sits beneath it. Completing the plan changes no code.

So it has no entry in a `coverage.json`, it never appears in `DRIFT.md`, and it is never stamped. `find_plans` does not find it, because that search reads coverage. Search the plan prose instead.

## Nothing verifies a claim but its sources

Code and tests verify a plan that describes code. Here a claim is verified by the sources it rests on and by the reader.

- **Facts are sourced.** A fact names where it comes from.
- **Inference is marked.** A conclusion drawn from the facts reads as a conclusion.
- **Assumptions stay visible.**

Evidence, interpretation and proposal carry different authority. A reader never has to guess which one a sentence is.

## Sources live in `_docs/`

The plan's `_docs/` folder holds the sources the plan reasons from. A conclusion the plan reaches never moves into `_docs/`, because the plan would then cite itself as evidence.

## Named things are checked by hand

A design names its parts, and no compiler checks the names. A part that is renamed, a superseded signature in pseudo-code and a dropped numbered item are flagged by nothing. Whoever changes a name checks every use of it against its current definition.

## The finished bar

The plan is finished when the artifact stands on its own. A cold reader gets the frame, the method, the conclusions and the open uncertainty from the file, with nothing to recover from anywhere else.

## When the concern becomes code

A plan of this kind sometimes turns into something to build. Its place in the tree stays the same. Its plan `.md` files gain coverage as the code lands, and from then on [CODE_BINDING.md](CODE_BINDING.md) applies to them.
