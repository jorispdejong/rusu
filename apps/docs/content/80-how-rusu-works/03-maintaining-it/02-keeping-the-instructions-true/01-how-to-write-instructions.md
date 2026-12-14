# How to write instructions

An instruction is read by an agent that knows nothing and wants to keep moving. Writing one well is a skill of its own, and the engine holds a manual on it, `_rusu/docs/HOW_TO_WRITE_INSTRUCTIONS.md`. An agent reads it before it writes a statement anywhere in `_rusu/`.

## A box, not a path

A list of steps covers only the cases its writer imagined, and ends at the first case nobody foresaw. A manual describes the world the agent works in instead, with its objects, their states and what always holds. Its rules are the walls of a box, and inside them the agent moves freely. An agent can reason from a described world about a case the manual never mentions.

## Written for a cold reader

The writer holds the whole context of its task, and the reader holds none of it. The reader knows only what the file says, so "as discussed" tells it nothing. A rule states a property of the good result, with a reason that names what breaks. The check is a cold read. The writer reads the file as though it were the only file it will ever see.
