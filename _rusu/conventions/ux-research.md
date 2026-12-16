# Researching how respected products solve a part

A part that respected products have already solved, designed from a blank page, ends up worse than what its reader uses every day. A code block with a copy button, a search, a navigation tree and an install page are such parts. So before such a part is designed, a handful of products that solve it well are studied, and what they share shapes the design.

The research is input to a design. It comes before the design step of [paper.md](paper.md), and it produces no design and no code.

## When a part is researched

- **A part with strong prior art is researched.** The sign is a part its reader will hold against the polished version they already know.
- **A part that is new is not.** Nothing exists to study.
- **A trivial part is not.** A single link with one obvious behavior teaches nothing.

The test is whether a reader has used this part elsewhere this week. When in doubt, research it. The research costs an hour of reading, and a familiar part that feels worse than the reader expects costs a redesign.

## The frame

A finding is useful only when it can be judged for this part. "A good code block highlights syntax" says nothing until the frame says "ours shows one shell command that a person copies once". So the research opens with the frame, and every finding is held against it.

The frame states these.

- **The part,** where it stands and what its reader is doing there.
- **What the part must not do,** such as the limits the plan and its `MEMORY.md` set.
- **Its family.** The parts already built or designed that it stands beside, whose look and behavior it mirrors. A part that ignores its family reads as bolted on, however good it is alone.

## The sources

The choice of sources decides the worth of the research. Three to six are studied.

- **The reference.** The one product everyone holds this part against.
- **Strong peers.** A few others with a take of their own, so more than one good answer is seen.
- **Writing on good practice and accessibility,** such as the guides of design systems. They state what products follow and rarely say, such as reaching every control by keyboard.

Two properties hold for every product chosen.

- **It is respected for how it works, not for its size.** A large product with a mediocre part teaches the wrong thing. The test is whether a thoughtful designer would point at it for this part.
- **It is not the product whose own format the part shows.** To design how a page shows Markdown, study sites that show Markdown, not a Markdown editor. The maker of a format builds for authoring and for its own history, and studying it pulls the design towards rebuilding that product.

## What is taken from a source

- **What a source does, and never how it is built.** Its controls, how they behave, their defaults and how it handles the edge cases are taken. Its library, its framework and its code are not. They do not carry over to this stack.
- **What a source adds that the others lack,** in a line or two. "The blob view of GitHub: line numbers, a link per line, a wrap toggle, copy as raw text" is a finding. "GitHub shows code" is not.

## The findings are sorted by their worth to this part

A flat list of features is no analysis. Every behavior found is placed in one of three groups, with one line that says why it lands there for this part.

- **Expected.** Every serious product has it, and without it the part reads as broken.
- **Worth having.** Not everywhere, and a clear gain for this part given its frame.
- **Left out.** Real, and unfit for this part, its scope or its family. The reason is written down, so that leaving it out is a decision on record and not an oversight.

The same behavior can be expected in one part and left out of another. That is why it is sorted against the frame and never copied from a source.

## The rules behind the behaviors

Some findings are rules that hold across sources, such as "Copy copies the raw text, never the rendered markup" or "The content is readable without the highlighting". They are written as rules. A rule reaches further than a feature, because it also binds a behavior nobody has thought of yet.

## Where the research lands

- **The research is a file in the `_docs/` folder of the plan it serves.** It holds the frame, the sources with what each adds, the sorted findings and the rules. The plan points at it with a trigger, as [recursive-planning/INSTRUCTIONS.md](../docs/recursive-planning/INSTRUCTIONS.md) describes for `_docs/`.
- **The conclusion lands in the Approach of the plan.** It states what is built, in the look and behavior of the family, which pieces carry the part and which only round it out, and what is left out and why. Research that lists options and recommends none is not finished.
- **What the research could not settle is an open thread of the plan.**
- **A choice between directions that truly differ goes to the user.** The research narrows the choice and states a recommendation. It does not make the choice.
