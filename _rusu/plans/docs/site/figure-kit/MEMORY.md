# Memory

## Alternatives are passed to a kit part as a list of items

`RestCycle` and `ByArrivals` take their alternatives as an `items` list, one entry per alternative, and never as children. **Why:** the drawings of a page render on the server, and a fragment they pass to a client part of the kit arrives flattened into its pieces, so each piece would take its own turn and an outcome would never show whole. **Mistake it prevents:** turning the `items` prop back into children, or wrapping several alternatives in fragments, because children look like the natural React shape.

## Each composition gets an element of its own

The wide and the tall composition of a figure each take a drawing element made for them, such as `drawingOf(WIDE)` and `drawingOf(TALL)`, or `<Drawing />` written twice. **Why:** the drawings render on the server, and one element passed to both compositions arrives as one, so both copies carry the same ids for their gradients and shadows. A fill or a shadow then points at the first copy, which is the hidden wide one on a phone, and cards, spines and the user lose their fill there. **Mistake it prevents:** passing one `drawing` element to `wide` and `tall` because the two compositions draw the same thing, as figures in turns do.
