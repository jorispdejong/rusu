# Issues

An issue tracker is where work is written down before it has a place in the plan folders, and where the user steers what is worked next. This file holds what is true whatever the tracker is. The tracker of the project has a convention of its own, which names its statuses and its tools.

## Two places, one line

The plan folders are the source of truth, so every agent acts on what they say. A rough thought written there reads as a decision. The tracker is edited without a commit, so nothing flags a fact that is written in both places and changed in one.

- **The tracker holds what is not yet true.** That is an idea, a wish, a report of a bug, and the order in which work is taken.
- **The plan folders hold what the project is and what is decided.**
- **No fact is written in both.** A fact moves from the tracker to the plan folders once, at pickup. It is never copied.
- **A plan never names an issue.** An issue is renamed, merged or closed without a commit, so the reference goes wrong in silence. The issue names the plan.

## An issue before pickup

Before pickup the issue is the only home of what it says. It can be one rough sentence or a worked-out text. It may name plan folders or none. A plan folder it names is a hint, and pickup places the issue again.

- **An issue an agent writes states a problem.** "The export drops every reference after the first page" is a problem. "Add pagination to the export" is a fix. The writer is rarely the worker, and a fix written before the work starts is unchecked against the code and steers the worker toward it. What the user writes is theirs and is left as written.
- **A problem has one issue.** Search the tracker in more than one phrasing before you write an issue. A match is the issue. Its description is rewritten when what you know changes the problem, and is otherwise left alone.
- **New information goes into the description.** A comment is a second place for the same problem, and a reader of the description never sees it.
- **Issues are linked through the relations of the tracker,** never in the description.

## Pickup

Pickup is the moment an agent starts to work an issue. It is the one crossing from the tracker to the plan folders.

- **Pickup is intake, with the issue as the request.** Read [INTAKE.md](../docs/recursive-planning/INTAKE.md) before you pick up an issue. The issue is placed and framed as a plan like any other request.
- **The description is then rewritten to two parts.** The first states the problem in a few sentences. The second names the plan folders that now hold it. Everything else the description held lives in those plans from here on.
- **Pickup is no decision to build.** An issue that is an idea is picked up to be weighed. Its plan states the idea as a question, such as "Whether exports carry page numbers, because long exports are hard to cite". Whether it is pursued is a question for the user in the `QUESTIONS.md` of that plan, and the research lives in the plan until it is answered.
- **An idea the user turns down leaves the plan folders.** Its plan and its line in the parent are removed, and the issue is dropped in the tracker. A reason the next agent would otherwise trip over is one entry in the `MEMORY.md` of the parent.
- **An issue that cannot be placed is not picked up.** Nothing is written in the tracker or the plan folders. Tell the user why.

## An issue after pickup

After pickup the issue is a ticket in a queue. It says which status the work is in and where the work lives.

- **Where the work stands is read in the plan.** The approach, the steps, the cursor and the open questions are there. A question for the user goes into `QUESTIONS.md` and never into the issue.
- **An issue changes only when its work changes.** A session that ends, a step that completes and a plan that is refined all leave the issue as it is.
- **The issue names plan folders that exist.** When a plan it names is moved, the description is corrected by whoever finds it.

## Statuses

Each status has one meaning. The convention of the tracker names the status that plays each role.

- **Idea** holds what is written down and not decided on. An issue an agent writes on its own lands here.
- **Accepted** holds what the user decided is worth doing. An issue the user asks an agent to write lands here.
- **In progress** holds an issue an agent has picked up and is working.
- **Ready** holds an issue whose plan is designed and waits to be built. The approach and the steps are in the plan and merged, so the agent that builds it finds them.
- **In verification** holds an issue whose work is done and not yet checked.
- **Done** holds an issue whose result the user checked.
- **Dropped** holds an issue that is not done, because it was turned down or another issue holds the same problem.

## Who moves an issue

Each move has one owner, so the user and an agent never write the same field.

- **The user owns the decisions.** These are from Idea to Accepted, from In verification to Done, the order of the issues and which issue is picked up next. An agent makes one of these moves only when the user says so in the session.
- **An agent owns the moves that follow the work.** Pickup moves the issue to In progress. A designed plan that is left for another agent to build moves it to Ready. Finished work moves it to In verification, never to Done.
- **An agent keeps the tracker clear.** A duplicate is merged, and a title that no longer names its problem is rewritten.

## A session without the tracker

The work goes on through the plan folders, which hold everything it needs. Tell the user which move of an issue you could not make.
