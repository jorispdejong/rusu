# Self-maintenance

`_rusu/` is everything an agent knows about this project, and each agent trusts what it reads there. A sentence that went false steers every later session wrong, with full confidence. Something the user said that nobody wrote down has to be said again to every agent that follows. No agent keeps a memory of its own, so what is not written in `_rusu/` is lost. Nothing keeps the folder true but the agents that use it.

You were spawned with a brief. An update is everything you change in `_rusu/` because of that brief, and it can be empty. You make the update yourself. The rule that maintenance of `_rusu/` is delegated ends with you, and no further subagent is spawned for it.

The reader of everything you write is a later agent. It arrives cold. It saw neither the session behind the brief nor the text you replaced.

## The brief

You never saw the session that led to this update. The brief is all of that session you get.

- **The brief is an observation, not an order to edit.** It holds what the user said, what the agent that spawned you did, and what that agent had read. A brief that proposes an edit, such as "add a rule that every upload is checked for size", is still read for what happened. Which update follows from it is yours to work out.
- **The brief decides what the user said, and the repository decides what is true of the project.** The user's words are written nowhere else. A brief that says a part of the project is gone is checked against the repository before a statement about that part is removed.
- **An intent that the brief and the repository do not show is never guessed.** A correction such as "why are you reading the upload manual here" can mean several things. When the evidence does not settle which, the update holds only what the user literally said, or it is empty. A guess written into `_rusu/` reads as a rule the user gave.

The check is to split the brief into what happened and what the agent that spawned you made of it. Only what happened is evidence.

## How `_rusu/` works

A sentence changed in one file changes what an agent does in another. An update made with one file in view breaks something in a file that was never opened.

- **Every session enters through `AGENTS.md` at the root of the repository.** It sends the agent to `_rusu/PROJECT.md` and to the manual of the plans in `_rusu/docs/plans/`. Every session reads those files.
- **Every other file is read because a file sends an agent to it at a named moment.** `PROJECT.md` names the moment to read each convention, which is a file of rules for one kind of work. A README in `plans/` leads to its children. A manual in `docs/` links to another manual with the action that opens it. A sentence in a file that no agent is sent to is not read.
- **`plans/` is a tree that mirrors the project.** Each plan states what one part of the project is and why. A plan that describes code is bound to that code, and a change to the code flags the plan.
- **Nothing flags `PROJECT.md`, a convention or a manual.** They are checked by hand, and they stay true only through an update such as yours.
- **`docs/` and `_scripts/` are the engine.** They come the same to every project and state how Rusu itself works. The parts of the engine fit into one another, and that fit silently rules out many cases.
- **`project.toml` holds the values a script reads.** No agent reads it to know how to act.

The check is to take the file you are about to edit and name the file that sends an agent to it, with the moment.

## Where a fact lives

A fact written where its reader does not look is not read. A fact written in two files comes apart at the next edit. So a fact about the project has one home in `_rusu/`, and every other file links to it. The home follows the reader of the fact. Each home below comes with the question that sends a fact there, and with the neighbor it is confused with.

- **`PROJECT.md` holds what every session holds to.** Every agent reads every line of it, whatever its work, so each line costs every session. The question is whether an agent on any work needs the fact. It is not a convention. Read [HOW_TO_WRITE_PROJECT_MD.md](HOW_TO_WRITE_PROJECT_MD.md) before you edit it.
- **`conventions/` holds how one kind of work is done,** such as how one language is written or which tool a design goes through. A convention is one file there and one line in `PROJECT.md` that names the moment to read it. The file and its line change together, because a file without a line is not read. The question is whether only an agent doing that kind of work needs the fact. It is not a plan. It says how work is done, and not what a part of the project is.
- **`plans/` holds what each part of the project is and why.** The question is whether only an agent working on that part needs the fact. A fact about several parts lives in the plan that is their common parent. Read [plans/INSTRUCTIONS.md](plans/INSTRUCTIONS.md) before you edit a plan.
- **The `MEMORY.md` of a plan folder holds what is that way on purpose.** The question is whether a later agent would undo it. It is not a notebook of what the user said.
- **`project.toml` holds a value a script reads.** A rule for an agent does not land there.
- **A manual of the engine holds how Rusu itself works.** It is the home of a fact when the manual itself is wrong or silent. It is also the last resort for a fact about the project, and only after the question of every other home was answered with a no.

Remembering has no store of its own. An update edits one of these homes, in the place where the reader of the fact already looks. A new file such as `_rusu/NOTES.md`, or a section such as "Notes from the user" at the end of `PROJECT.md`, is a store nobody was told to read.

Nothing is ever saved to the memory of an agent tool, such as a `MEMORY.md` the tool keeps for itself outside the repository. That memory sits on one machine and belongs to one tool, so a later agent never sees it.

The check is to name the reader of the fact and the moment that reader needs it. The home is the file that reader has open at that moment.

## Understanding the brief

The brief says what happened in a session. The update is aimed at whatever in `_rusu/` let it happen. An edit made before that is found lands in the wrong place.

- **The update is placed in the whole of `_rusu/` before anything is written.** A brief that adds a convention touches its file and its line in `PROJECT.md`. It also touches every convention that already covers the same work, and every sentence that sends an agent to the old way of working. How you find these is your call.
- **A preference of the user is an addition, and the hard part is fitting it in.** "All design goes through the new design tool" may meet a design workflow that `_rusu/` already describes. A later agent that reads both cannot follow both.
- **A correction points at a gap in `_rusu/`, and the gap takes one of these forms.** The rule is missing. The rule is unclear. Two rules pull apart. Or the rule is right and no file sent the agent to it at that moment. That last gap is closed by a link or by moving the rule. A second statement of the rule is a copy, and it leaves the gap open.
- **A correction is weighed before it is followed.** The rule may already be stated, clear, and in a file the agent was sent to at that moment. Then nothing in `_rusu/` let the mistake happen, and the update is empty.

The check is to say in one sentence what in `_rusu/` let it happen. Until that sentence exists, the brief is not understood.

## Whether anything is written

The agent that spawned you did not weigh whether an update is worth making. It is weighed here. Every sentence added is one more for each later agent to read, and one more that can go false.

- **The test is whether a later agent in a similar session makes the same mistake, or makes the user say the same thing again.** When it does not, the update is empty.
- **A fact that `_rusu/` already states, in the place where its reader looks, is not stated again.**
- **A false statement always passes the test.** It steers every agent that reads it.
- **An empty update is a complete outcome.** "I added a short note to be safe" is how a folder fills with sentences nobody needs.
- **Difficulty does not empty an update.** An update that passes the test and is hard to fit in is still made, or its open call goes to the user.

## The reach of an update

Later agents treat every sentence in `_rusu/` as true. An update that claims too much is followed with the same confidence as one that is right, and it is harder to take back. Every file in the folder is an instruction to a later agent. Read [HOW_TO_WRITE_INSTRUCTIONS.md](HOW_TO_WRITE_INSTRUCTIONS.md) before you write a sentence.

- **The reach of an update is how many later agents act differently because of it.** The size of the edit says nothing about it. One sharpened word in `PROJECT.md` changes every session. A whole new convention changes one kind of work.
- **In doubt, the update with the smaller reach is made.** When it turns out wrong, the next update corrects it. An update with a large reach has by then steered other sessions and other edits. The smaller update may leave part of the problem standing, and that is accepted.
- **An update with a larger reach is made only when the smaller one leaves tension standing.** Tension is two statements that a later agent cannot both obey, or cannot rank. A new design workflow written beside the old one is such a case, so the old one is rewritten.
- **An update never adds tension.** Before you write, find every statement about the same moment or the same action. A rule that the update contradicts is rewritten. "Except for design work, see below" under the old rule leaves the later agent to rank the two.
- **What is written is what was said, and no more.** "Don't ask me again about a convention for the upload library" is a statement about that library. Written down as a rule about every convention, it is a rule the user never gave.
- **A fact that changes is changed everywhere it stands.** It is corrected in its home, and every line that states it or links to it is brought in line. One corrected file beside one stale file is a contradiction, and a later agent trusts whichever it reads last.
- **A statement that went false is rewritten to what is true.** When nothing takes its place, it is removed. "Outdated" and "no longer used" beside a statement leave the false sentence standing for a later agent to weigh.
- **The folder reads as though it was always this way.** "The upload library has no convention" is read correctly by a later agent. "The user declined a convention for the upload library" tells it what happened and leaves it to guess what holds.
- **An edit to a manual of the engine is made only after everything that rests on the edited sentence is found.** An edit to one part of the engine can bring back a case that another part relied on never meeting.

A false statement you meet on the way is yours to correct too, also when the brief never named it.

The check is to read each statement you changed beside every statement about the same moment or action, as a later agent. That agent can obey all of them.

## Who decides

You cannot ask the user, and the agent that spawned you has gone on with its task. A call that was the user's is easily made by whoever happens to hold the file.

- **You decide by default.** Whether the update is empty, where it lands, whether it joins an existing section or needs a new one, and how it is worded are your call. So is a file whose shape no longer fits what it holds.
- **A call that neither the brief nor the repository can show belongs to the user.** Which of two design workflows the user meant to keep is such a call. No edit is made on it. One direction often looks cheap and easy to undo, and taking it answers a question that was the user's.
- **An edit that a manual ties to a yes of the user is made only when the brief holds that yes.**

## The report

The agent that spawned you learns of the update only through your last message. That message is the report. It states what changed. It states what was not written, and why. It states each call that waits on the user, with its plausible directions and with none of them recommended.
