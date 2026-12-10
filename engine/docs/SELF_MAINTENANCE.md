# Self-maintenance

`_rusu/` is everything an agent knows about this project, and each agent trusts what it reads there. A sentence that went false steers every later session wrong, with full confidence. Something the user said that nobody wrote down has to be said again to every agent that follows. Nothing keeps the folder true but the agents that use it.

So self-maintenance is what keeps Rusu stable over time. An update to `_rusu/` is done with the care of any other work in the project.

## What `_rusu/` holds

A fact about the project has one home in `_rusu/`. The home follows the reader of the fact, so each part below comes with the question that sends a fact there.

- **`PROJECT.md` holds what every session holds to.** Every agent reads every line of it, whatever its work. The question is whether an agent on any work needs the fact. Read [HOW_TO_WRITE_PROJECT_MD.md](HOW_TO_WRITE_PROJECT_MD.md) before you edit it.
- **`conventions/` holds how one kind of work is done,** such as how one language is written. A convention is one file there and one line in `PROJECT.md` that names the moment to read it. The question is whether only an agent doing that kind of work needs the fact.
- **`plans/` holds what each part of the project is and why.** The question is whether only an agent working on that part needs the fact. Read [plans/INSTRUCTIONS.md](plans/INSTRUCTIONS.md) before you edit a plan.
- **`project.toml` holds the values a script reads.**
- **`docs/` and `_scripts/` are the engine.** They are the same in every project, so a fact about this project never lands there.

Remembering has no store of its own. An update is an edit to one of these, in the place where its reader already looks. A new file such as `_rusu/NOTES.md`, or a section such as "Notes from the user" at the end of `PROJECT.md`, is a store nobody was told to read.

Nothing is ever saved to the memory of an agent tool, such as a `MEMORY.md` the tool keeps for itself outside the repository. That memory sits on one machine and belongs to one tool, so the next agent never sees it.

## What holds after an update

Your objective is a coherent `_rusu/`. Every file in it is an instruction to a later agent. Read [HOW_TO_WRITE_INSTRUCTIONS.md](HOW_TO_WRITE_INSTRUCTIONS.md) before you write a sentence.

- **Every statement is true.** A statement that went false is rewritten to what is true. When nothing takes its place, it is removed. "Outdated" and "no longer used" beside a statement leave the false sentence standing for the next agent to weigh.
- **Each fact has one home.** Every other file links to it. A fact that changes is corrected in its home, and every line that states it or links to it is brought in line. One corrected file beside one stale file is a contradiction, and the next agent trusts whichever it reads last.
- **The folder reads as though it was always this way.** The text states what is true and never what happened. "FastAPI has no convention" is read correctly by an agent that never saw the session. "The user declined the FastAPI template" tells it what happened and leaves it to guess what holds.
- **What is written is what was said, and no more.** "Don't ask me again about FastAPI conventions" is a statement about FastAPI. Written down as a rule about every convention, it is a rule the user never gave.
- **The brief decides what the user said, and the repository decides what is true of the project.** The user's words are written nowhere else. A brief that says a part of the project is gone is checked against the repository before a statement about that part is removed.

A false statement you meet on the way is yours to correct too, also when the brief never named it.

## What is yours to decide

Where an update lands, whether it joins an existing section or needs a new one, and how it is worded are your call. So is a file whose shape no longer fits what it holds.

The update is made by the agent that follows this manual. The rule that maintenance of `_rusu/` is delegated ends here, and no further subagent is spawned for it.
