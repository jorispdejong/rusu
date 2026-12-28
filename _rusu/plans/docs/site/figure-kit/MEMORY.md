# Memory

## Alternatives are passed to a kit part as a list of items

`RestCycle` and `ByArrivals` take their alternatives as an `items` list, one entry per alternative, and never as children. **Why:** the drawings of a page render on the server. A fragment they pass to a client part of the kit arrives flattened into its pieces. Each piece would then take its own turn, and an outcome would never show whole. **Mistake it prevents:** turning the `items` prop back into children, or wrapping several alternatives in fragments, because children look like the natural React shape.

## Each composition gets an element of its own

The wide and the tall composition of a figure each take a drawing element made for them, such as `drawingOf(WIDE)` and `drawingOf(TALL)`, or `<Drawing />` written twice. **Why:** the drawings render on the server, and one element passed to both compositions arrives as one. Both copies then carry the same ids for their gradients and shadows, and every fill and shadow points at the first copy. On a phone the first copy is the hidden wide one, so cards, spines and the user lose their fill. **Mistake it prevents:** passing one `drawing` element to `wide` and `tall` because the two compositions draw the same thing, as they do in figures in turns.

## The width of Manrope is measured per character

The kit works out the width of a text in Manrope from a table with a width for each character. **Why:** the drawings render on the server, where no text can be measured. The letters of Manrope differ widely in width. With one width for every character, the strike of a rewrite runs past a text of narrow letters. **Mistake it prevents:** replacing the table with one average width, as the code font has, because the table looks like needless detail.
