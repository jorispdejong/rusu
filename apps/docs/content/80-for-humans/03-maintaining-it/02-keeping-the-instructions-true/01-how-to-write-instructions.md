# How to write instructions

A manual is any text an agent reads cold to know how to act, such as a manual of the engine, a convention, a skill or a prompt. Self-maintenance keeps the manuals of `_rusu/` true, and the engine holds one manual on how to write them, `docs/HOW_TO_WRITE_INSTRUCTIONS.md`. This page shows what it says. The examples follow one made-up project, whose manuals `UPLOADS.md` and `TRASH.md` describe how files are uploaded and deleted.

## Give the agent a box, not a path

A list of steps is a path. An agent walks it perfectly in the case its writer foresaw. In a case that is slightly different, such as a folder upload that stops halfway, the agent is slightly off at one step and no longer knows where to go. A path works only when it is followed exactly. An agent with no limits cannot be trusted either. So a manual is a box. It describes a world, with the objects, their states and what always holds. Its rules are the walls, and inside them the agent moves freely. When the agent meets the variation, it reasons from what holds in the world and stays inside the walls.

## Designing the box

Writing a manual is designing that box, and the wording is the small part. Six questions shape the design: who arrives and knowing what, what exists and always holds, where each fact lives, whose call it is, what a rule needs, and what keeps the manual true. Only then comes how it is said. A polished sentence about the wrong wall still sends the reader wrong.

## The reader

The reader is a capable agent that arrives cold, in the middle of a task, and reads the one file it was pointed at. It knows only what that file says, and nothing of the files beside it or of the discussion its writer had. So every rule it needs to act without harm stands in that file in full. A linked file adds the procedure and the edge cases, and its link names the moment to open it, such as "Read TRASH.md before you delete a file for good".

## The home of a fact

Two copies of a fact come apart, because the next edit changes one and leaves the other. So each fact has one home, in the file its readers open first, and every other file links to it. The check is a search: each fact is searched for across the manuals, and a second full statement is deleted.

## Who decides

The agent decides by default, and one boundary marks what goes to the user. The boundary names a kind of decision, such as a choice whose right outcome the work itself cannot show, never a list of cases. A decision across it is parked in a channel that holds the question and blocks the work, so a later agent resumes from the answer.

## The rule

A rule is read by an agent that wants to keep moving and reasons its way past whatever it cannot act on. So a rule is built from parts, and each part closes one way it fails. It states a property of the good result, names what breaks, quotes the wrong action, gives a test for a judgement call, closes the likely excuse, and matches its strength to the stakes. The check is the least willing reader: every gap it slips through is closed in the rule itself.

## Staying true

A wrong manual reads exactly like a right one, so it steers with confidence. A record ties a manual to the code it describes, with the commit at which the two last agreed. When the code moves on, the record turns silent drift into a flag. Whoever finds a wrong sentence fixes it in the same session, and the manual holds again.
