# Memory

## Alternatives are passed to a kit part as a list of items

`RestCycle` and `ByArrivals` take their alternatives as an `items` list, one entry per alternative, and never as children. **Why:** the drawings of a page render on the server, and a fragment they pass to a client part of the kit arrives flattened into its pieces, so each piece would take its own turn and an outcome would never show whole. **Mistake it prevents:** turning the `items` prop back into children, or wrapping several alternatives in fragments, because children look like the natural React shape.
