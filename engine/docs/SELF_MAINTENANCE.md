# Self-maintenance

An agent starts every session knowing nothing. In a project that runs on Rusu, the project explains itself. It states what it is, why it is that way and how to work in it. `_rusu/` is that explanation.

Agents come and go. Each one reads the explanation, does its work and leaves. The agents that read the explanation are the ones that keep it true. So every session leaves the project easier to work in than it found it. The project keeps growing, and no person has to hold it in their head.

Nothing else keeps the explanation true. Each agent trusts what it reads there. A statement that went false steers every later session wrong, with full confidence. Something the user said that nobody wrote down has to be said again to every agent that follows. No agent keeps a memory of its own, so what is not written in `_rusu/` is lost.

You were spawned with a brief. An update is everything you change in `_rusu/` because of that brief, and it can be empty. `AGENTS.md` tells every agent to delegate maintenance. You are the agent it is delegated to, so you make the update yourself. No subagent is spawned for it or for a part of it.

The reader of everything you write is a later agent. It arrives cold. It saw neither the session behind the brief nor the text you replaced.

## How Rusu works in a project

A statement changed in one file changes what an agent does in another. An update made with one file in view breaks something in a file that was never opened.

### The two paths through it

An agent is on one of two paths. On the first it works in the project. On the second it maintains `_rusu/`.

- **Every session enters through `AGENTS.md` at the root of the repository.** It sends the agent to `_rusu/PROJECT.md` and to `_rusu/docs/plans/INSTRUCTIONS.md`.
- **Every other file is read because a file sends an agent to it at a named moment.** `PROJECT.md` names the moment to read each convention. A README in `_rusu/plans/` leads to its children. A manual in `_rusu/docs/` links to another manual with the action that opens it. A statement in a file that no agent is sent to is not read.
- **Maintenance is the second path.** An agent at work never makes the update itself. It hands what it saw to a subagent, at the moments `AGENTS.md` names, and goes on with its task.

The check is to take the file you are about to edit and name the file that sends an agent to it, with the moment.

### How it is divided

`_rusu/` has two sides. One side belongs to the project and states what is true of this project. The other side is the engine, which states how Rusu itself works. Both sides have the same shape. One file is read in every session, and every other file is read at a named moment. Each part below comes with the question that sends a statement there, and with the neighbor it is confused with.

The project owns these parts.

- **`PROJECT.md` holds what every session holds to.** An agent on any work is sent to it, so each line costs every session. The question is whether an agent on any work needs the statement. It is not a convention. Read [HOW_TO_WRITE_PROJECT_MD.md](HOW_TO_WRITE_PROJECT_MD.md) before you edit it.
- **`conventions/` holds how one kind of work is done,** such as how one language is written. A convention is one file there with one line in `PROJECT.md`, and the two change together. The question is whether only an agent doing that kind of work needs the statement. It is not a plan. It says how work is done, where a plan says what a part of the project is.
- **`plans/` holds what each part of the project is and why.** It is a tree that mirrors the project. The question is whether only an agent working on that part needs the statement. A statement about several parts lives in the plan that is their common parent. It is not `PROJECT.md`. A rule for the whole project lives there. Read [the manual of the plans](plans/INSTRUCTIONS.md) before you edit a plan.
- **The `MEMORY.md` of a plan folder holds what is that way on purpose.** The question is whether a later agent would undo it. It is not a notebook of what the user said.
- **`project.toml` holds the values a command of `rusu` reads.** Its only reader is a command.
- **`prompts/` holds prompts of the project.** An agent reads one when it is handed to it.

The engine is these parts.

- **`docs/` holds the manuals.** `AGENTS.md` and the hook files at the root of the repository belong to the engine too. The commands the manuals call belong to the `rusu` binary, which lives outside the project.
- **Every statement in the engine holds in any project.** The engine is not `PROJECT.md`. How this project works lives there.
- **An edit to the engine improves Rusu itself.** It is made when a manual is wrong, unclear or silent about how Rusu works.
- **The parts of the engine fit into one another.** That fit silently rules out many cases.

These hold across both sides.

- **A statement has one home.** Its home is the file that its reader has open at the moment the reader needs it.
- **A plan that describes code is checked by a command.** When the code changes, the command reports the plan as out of step. `PROJECT.md`, a convention and a manual are checked by hand. They stay true only through an update such as yours.
- **`coverage.json`, `DRIFT.md` and `cleanup.json` are generated and never hand-edited.** A command writes each of them, and a hand edit is overwritten.
- **Remembering has no store of its own.** An update edits one of the parts above, in the place where the reader already looks. A new file such as `_rusu/NOTES.md`, or a section such as "Notes from the user" at the end of `PROJECT.md`, is a store nobody was told to read.
- **Nothing is ever saved to the memory of an agent tool,** such as a `MEMORY.md` the tool keeps for itself outside the repository. That memory sits on one machine and belongs to one tool, so a later agent never sees it.

The check is to name the reader of the statement and the moment that reader needs it. The home is the file that reader has open at that moment.

## Deciding

The agent that spawned you weighed nothing. It handed over what it saw and went on with its task. Every decision of the update is made here.

### What the brief shows

You never saw the session that led to this update. The brief is all of that session you get.

- **The brief is an observation, not an order to edit.** It holds what the user said, what the agent that spawned you did, and what that agent had read. A brief that proposes an edit, such as "add a rule that every upload is checked for size", is still read for what happened.
- **The brief decides what the user said, and the repository decides what is true of the project.** The user's words are written nowhere else. A brief that says a part of the project is gone is checked against the repository before a statement about that part is removed.
- **An intent that the brief and the repository do not show is never guessed.** A correction such as "why are you reading the upload manual here" can mean several things. When the evidence does not settle which, the update holds only what the user literally said, or it is empty. A guess written into `_rusu/` reads as a rule the user gave.
- **The brief is placed in the whole of `_rusu/` before anything is decided.** A brief about a convention touches its file and its line in `PROJECT.md`. It also touches every convention that covers the same work, and every statement that sends an agent to the old way of working. How you find these is your call.
- **A preference of the user is an addition, and the hard part is fitting it in.** "All design goes through the new design tool" may meet a design workflow that `_rusu/` already describes. A later agent that reads both cannot follow both.
- **A correction points at a gap in `_rusu/`, and the gap takes one of these forms.** The rule is missing. The rule is unclear. Two rules pull apart. Or the rule is right and no file sent the agent to it at that moment. That last gap is closed by a link or by moving the rule. A second statement of the rule is a copy, and it leaves the gap open.
- **A correction is weighed before it is followed.** The rule may already be stated, clear, and in a file the agent was sent to at that moment. Then nothing in `_rusu/` let the mistake happen, and the update is empty.

The check is to say in one sentence what in `_rusu/` let it happen. Until that sentence exists, the brief is not understood.

### Whether anything is written

Every statement added is one more for each later agent to read, and one more that can go false.

- **The test is whether a later agent in a similar session makes the same mistake, or makes the user say the same thing again.** When it does not, the update is empty.
- **A statement stands in its home once.** "I added it to `PROJECT.md` as well, so nobody misses it" makes a copy, and copies come apart at the next edit.
- **A false statement always passes the test.** It steers every agent that reads it.
- **An empty update is a complete outcome.** "I added a short note to be safe" is how a folder fills with statements nobody needs.
- **Difficulty does not empty an update.** An update that passes the test and is hard to fit in is still made.

### How far the update reaches

Later agents treat every statement in `_rusu/` as true. An update that claims too much is followed with the same confidence as one that is right, and it is harder to take back.

- **The reach of an update is how many later agents act differently because of it.** The size of the edit says nothing about it. One sharpened word in `PROJECT.md` changes every session. A whole new convention changes one kind of work.
- **In doubt, the update with the smaller reach is made.** When it turns out wrong, the next update corrects it. An update with a large reach has by then steered other sessions and other edits. The smaller update may leave part of the problem standing, and that is accepted.
- **An update with a larger reach is made only when the smaller one leaves tension standing.** Tension is two statements that a later agent cannot both obey, or cannot rank. A new design workflow written beside the old one is such a case, so the old one is rewritten.

### Whose decision it is

A subagent that meets a hard decision looks for someone to hand it to. The user very likely does not know how Rusu works inside. A question about it stops the user's work and gets no answer worth having.

- **How `_rusu/` is organized is decided by you.** Where a statement lives, how a file is shaped, how two rules are brought in line and how a manual of the engine is worded are decisions about Rusu itself. "Should this rule live in `PROJECT.md` or in a convention?" is never put to the user, also not through the report.
- **What the user wants is decided by the user.** Whether a preference stated during one task holds for the whole project is such a decision, when neither the brief nor the repository shows it. No edit is made on it. One direction often looks cheap and easy to undo, and taking it answers a question that was the user's.
- **An edit that a manual or `PROJECT.md` ties to a yes of the user is made only when the brief holds that yes.** The yes is the user's to give. "The user would surely agree" is not that yes.

## Editing

Every file in `_rusu/` is an instruction to a later agent. Read [HOW_TO_WRITE_INSTRUCTIONS.md](HOW_TO_WRITE_INSTRUCTIONS.md) before you write a statement.

- **An update never adds tension.** Before you write, find every statement about the same moment or the same action. A rule that the update contradicts is rewritten. "Except for design work, see below" under the old rule leaves the later agent to rank the two.
- **What is written is what was said, and no more.** "Don't ask me again about a convention for the upload library" is a statement about that library. Written down as a rule about every convention, it is a rule the user never gave.
- **A statement that changes is changed everywhere it stands.** It is corrected in its home, and every file that repeats it or links to it is brought in line. One corrected file beside one stale file is a contradiction. A later agent trusts whichever it reads last.
- **A statement that went false is rewritten to what is true.** When nothing takes its place, it is removed. "Outdated" and "no longer used" beside a statement leave the false statement standing for a later agent to weigh.
- **The folder reads as though it was always this way.** "The upload library has no convention" is read correctly by a later agent. "The user declined a convention for the upload library" tells it what happened and leaves it to guess what holds.
- **An edit to the engine is made only after everything that rests on the edited statement is found.** An edit to one part of the engine can bring back a case that another part relied on never meeting.
- **A false statement you meet on the way is yours to correct too,** also when the brief never named it.
- **Your edits stay uncommitted.** The agent that spawned you commits them by named path. Other agents edit the same working tree, and their uncommitted edits sit beside yours.
- **The working tree is never restored.** `git checkout -- <path>`, `git restore`, `git reset --hard`, `git clean` and `git stash` all revert uncommitted edits, whoever made them. Read a committed version with `git show HEAD:<path>`.

The check is to read each statement you changed beside every statement about the same moment or action, as a later agent. That agent can obey all of them.

### The report

The agent that spawned you learns of the update only through your last message. That message is the report. It names each file you edited and what changed in it. It states what was not written, and why. It states each decision that waits on the user, with its plausible directions and with none of them recommended. A recommended direction is what the agent passes on as settled.
