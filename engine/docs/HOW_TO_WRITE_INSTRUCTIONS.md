# How to write instructions

A manual here is any text an agent reads cold to know how to act, such as a manual, a supporting doc, a skill or a prompt. One statement in a manual is a rule.

A manual tells a capable agent what to do without handing it a playbook. A playbook is a path, and a path ends at the first case its writer did not foresee. An agent with no limits at all cannot be trusted either. So a manual describes the world the agent works in. The world is a box. Its rules are the walls, and inside them the agent moves freely.

Writing a manual is therefore designing that box. The wording is the small part. A polished sentence about the wrong wall still sends the reader wrong.

## The reader

The writer holds the whole context of the task. The reader holds none of it. A manual written for a reader who shares the writer's context fails the moment a stranger opens it.

The reader is an agent at the start of a session. It is capable. It arrives cold. It is already in the middle of a task. It reads the file it was pointed at. It opens another file only when something tells it to.

- **The reader knows only what the manual says.** An agent writes "Uploads now go through the new pipeline, as discussed". The reader knows neither the old pipeline nor the discussion.
- **A reader of this manual alone is still safe.** Every rule the reader needs to act without harm is stated in the manual in full. A linked file adds the procedure and the edge cases, never the rule itself. A rule that sits behind a link is broken by every reader who skips the link.
- **A link names the action that opens it.** "For more details, see TRASH.md" gives no moment, so the reader opens every link or none. "Read TRASH.md before you delete a file for good" fires exactly when it matters.
- **Where a wrong guess destroys something, the manual names the safe action.** "A file whose sharing state is unclear is treated as shared" keeps a cold reader from guessing. Every other unsettled case is the agent's call. The safe action comes from someone who knows, and is never invented.

The check is a cold read. Open the manual as though it were the only file you will ever see. For each action it allows, ask whether you could take it without breaking a rule stated somewhere else. Then ask of each link when you would open it. "When I want to know more" names no moment, so that link still needs a trigger.

## The world

An agent reads a manual cold and then meets a case the writer never saw. A list of steps covers only the cases its writer imagined. A described world covers the rest, because the agent can reason from what is true in it.

- **A sentence in a manual is a wall and never a step.** "1. Read the upload handler. 2. Add the size check. 3. Run the tests." is the plan of one task and not a manual. "An upload is checked for size before it is stored" is a wall. The agent finds its own way to keep it.
- **An order is stated only where another order breaks something.** "The blob is stored before its row is written" is such an order, because a row that points at no blob fails every download. The test is to swap two steps. When nothing breaks, the list is a path, and each step becomes a wall or goes.
- **The world is its objects, their states and what always holds.** The manual names them. It defines what an agent does when it arrives and what it does before it leaves. The work in between is left to the agent.
- **Each object answers one stated problem.** "A deleted file is lost the moment a user clicks the wrong button" is what justifies a trash folder. Without the problem, the next writer cannot tell whether a new need belongs in the object. The object then swells until it means nothing.
- **Each object has a purpose, a shape and a boundary.** The purpose is the problem it solves. The shape is what the object holds and when it exists. The boundary names the neighbor it is most often confused with: "The trash holds deleted files until they expire. It is not an archive." Without a boundary two objects merge into one. The agent then files a fact in either.
- **An invariant is a property that always holds.** "A file in the trash never appears in search." "Make sure to keep the folder sizes updated" is a wish. It names neither the state that must hold nor what holds it.
- **What is left to the agent is said to be left.** "How a folder is restructured is your call" settles the matter. A reader who meets silence cannot tell a deliberate gap from a forgotten one. It guesses.
- **A gray area gets the signs on each side, a test and a default.** A gray area is a judgement call, such as whether a feature is one module or several. The manual names it with its signs, its test and its default, such as "When in doubt, split."

The check is to delete every step from the draft. If a reader can still tell what exists, what always holds and what it may decide, the world stands. Then pick a case the draft never mentions, such as a folder upload that stops halfway. If the draft gives no way to reason about it, an object or an invariant is missing.

## The home of a fact

Copies of a fact written in two files come apart. The next edit changes one copy and leaves the other. The reader trusts whichever copy it read last. A fact written in no file the reader opens is worse, because the reader never learns it exists.

- **Each fact has one home, and every other file links to it.** A list of trash rules in both UPLOADS.md and TRASH.md says too much in one and too little in the other.
- **The home follows the reader, not the topic.** A rule lives in the file each of its readers opens first. If every reader of the upload manual needs the rule for restoring a file, the rule lives there in full.
- **A rule that the readers of two files both need lives in the file both read first.** Where no such file exists, one file is its home. The other states the rule in one sentence and links to the home as the place to edit.
- **What holds in every project is kept apart from what one project chooses.** A general manual says "A branch is merged with a merge commit", which holds wherever it is read. "Work is merged into `develop`" is the choice of one project, and its home is that project's PROJECT.md. A project choice written into a general manual is wrong in every other project that reads it.
- **A link carries no summary of what it points at.** "Trashed files are removed after a while (see TRASH.md for details)" is a vague copy of a fact whose home is elsewhere.

The check is a search. Take each fact you wrote and search the manuals for it. A second full statement is a copy, and one of them is deleted. Then take each file and name its readers. A reader that opens only this file finds every rule it needs in it.

## Who decides

An agent at a crossroad may interrupt the user for a call it could make. It may also guess at a call that was never its own. A good manual settles who decides before the crossroad appears.

- **The agent decides by default.** Freedom stated once covers every case the writer did not foresee.
- **One boundary marks what goes to the user.** The boundary names a kind of decision, such as a choice between directions that truly diverge. A list of cases fails on the first case missing from it. The agent reads the gap as permission. "Ask before deleting files, renaming folders or changing the upload limit" is a list. "A change whose right outcome the work itself cannot show belongs to the user" is a boundary.
- **Ease does not move a decision across the boundary.** One direction often looks cheap and easy to undo. Taking it to keep moving answers a question that belonged to the user.
- **A parked decision has a channel.** A parked decision is a question written down for the user to answer later. It needs a channel that holds the question, blocks the work and lets a later agent resume from the answer. Read the section Asking the user in [AGENTS.md](../../AGENTS.md) at the root of the project, and the manual of the user who is away, [communication/USER_AWAY.md](communication/USER_AWAY.md), before you write a manual that parks a decision.
- **Work the user started asks the user directly.** Such work, like an upgrade, exists only because the user waits on it, so the user is there throughout. Its manual says "ask the user directly" and names no tool of a harness.

The check is to pick a crossroad the manual never mentions. If its owner is not the agent and the manual does not say so, the boundary is drawn by cases.

## The rule

A rule is read by an agent with no context that wants to keep moving. The agent follows the words it can act on. It reasons its way past the rest. So a rule is built from parts. Each part closes one way the rule fails.

- **The rule states a property of the good result.** "A plan states what it is" tells the reader what to produce. "Do not write history" names only one of many ways to miss it. A plain prohibition stays only for an action that destroys something, such as "Never empty another user's trash."
- **The reason names what breaks.** "An upload is checked for size before it is stored, because an oversized file fills the disk every user shares" lets the reader judge a case the rule never named. "For safety" is a slogan. A reason that restates the rule is deleted. A rule that only fixes a format or a name needs no reason, because the reader has no motive to bend it.
- **The wrong action is quoted in the agent's own words.** A category such as "avoid narrating history" leaves the reader to decide what falls inside it. A quote such as "verified in the last session" is recognized on sight. Quote the version that looks normal.
- **A judgement call comes with a test.** A reader with no context cannot use good judgement, because judgement needs the context it lacks. A test is a question the reader answers alone. "What does the next agent get wrong without this entry?" decides whether a memory entry exists. When you cannot write the test, the rule is not yet decided. It stays out of the manual.
- **The likely excuse is closed in advance.** A capable agent rarely breaks a rule outright. It finds a reason the rule does not apply in this case. "A deleted file stays in the trash for its full term, even when it looks like a duplicate, a temporary file or an empty folder" closes each excuse before it is made.
- **The strength matches the stakes.** "Always", "never" and emphasis inside a sentence are kept for a rule whose breach loses data or misleads every later reader. A manual that marks every rule as critical marks none of them.

The check is the least willing reader. Read the rule as the agent that wants to skip it, in the middle of a task. Every gap that agent finds is closed in the rule itself.

## Staying true

A wrong manual reads exactly like a right one. It steers with confidence, so it does more harm than no manual.

- **Every statement in a manual is something the writer knows.** A reason, a default or a behavior the writer was never given is not invented to fill a part. What the writer does not know goes to the user as a question, or the part stays out. A writer told only that legal holds exist writes "A file under legal hold is kept because regulators audit every deletion" and "A file whose hold state is unclear is treated as held". Both read as settled fact. Nobody decided either.
- **The text does not age.** A manual states what is true, never what happened to it. "The size check was verified in the last session" means nothing to a reader who never saw that session.
- **Tooling enforces what it can.** What a script, a hook or a generated file can enforce is enforced by tooling. The manual still states the rule in one sentence. The tooling catches the agent who skips the rule. The sentence tells the agent why its edit vanished, such as "The search index is generated and never hand-edited."
- **Staleness is found by a mechanism.** A record that ties a manual to the code it describes, with the commit at which the two last agreed, turns silent drift into a flag. Where no such record exists, a fact checked by hand is named as such in the sentence that states it.
- **The manual makes fixing a wrong sentence the job of whoever finds it.** "Out of scope for this task" is the sentence that lets a manual rot. The fix lands in the same session, unless its right outcome is a decision for the user.
- **The manual obeys its own rules.** A manual that bans counts and then counts teaches its reader that the rules are optional. Its writer reads past the breaks, because the writer knows what was meant. So a second reader checks the manual against each of its own rules in turn.

The check is to picture the most likely next change, such as a second trash policy. Every sentence that this change makes false is rewritten now.

## The prose

A settled design can still be lost in its wording.

Read the Writing style of [recursive-planning/INSTRUCTIONS.md](recursive-planning/INSTRUCTIONS.md) again before you write a sentence. A good manual also has these properties.

- **A rule is a fact about the system.** "A purged file is gone for good" reads as how the world is. "You should be careful when purging files" reads as advice.
- **A section opens on the problem.** "Two uploads with the same name can land in one folder at once" lets the reader judge a case the rules miss. "This section describes upload handling" gives it nothing to judge with.
- **A term is defined once and held fixed.** A "trashed file" stays a "trashed file". When it becomes a "deleted item" two sections later, the reader assumes a second state exists.
- **A comparison carries the test.** "The memory file is a short list of landmines" tells the reader what belongs in it, because a landmine is something the next agent steps on. A comparison that carries no test is decoration and goes.
- **Every name means something to a cold reader.** "Follow the upload flow" means something only to whoever drew the diagram. The concrete statement replaces it.

The check is to cover each sentence and ask what a cold reader gets wrong without it. If the answer is nothing, the sentence goes. Then mark every name you coined while designing, and replace each with what it stands for.
