# A session

An agent works in a session, and every session enters the plan tree the same way and leaves it the same way. What the agent does in between is its own. This page follows one session from the moment the agent arrives to the moment it stops.

## Enter, work, leave

A session enters in three steps. The agent reconciles any drift, finds the plans of its request, and reads each one with the `README.md` and `MEMORY.md` of its folder. How it then does the work is not prescribed. It leaves in four steps. It updates the plan folders, commits by named path, stamps coverage and confirms that no drift remains. A project that pushes adds one step of its own, and the stamp goes out with the commits it covers.

The next agent arrives the same way, and finds the tree as this one left it.

## Drift comes first

`DRIFT.md` exists when code changed after the plan that describes it was last stamped. It names the plan, the file that changed and the commits since the stamp. A session that finds it reconciles all of it before anything else, whoever caused it. The agent reads the code that changed and brings its plan back into agreement with it. It commits the plan and stamps the file again, so `coverage.json` records the new commit. Then it runs the drift check, which deletes `DRIFT.md` once nothing is left.

New work never starts on top of drift. The request waits until the tree is true again.

## Finding the plans

The agent maps the request to the plans that hold it. It searches coverage, which ties each plan to its code files, for the terms of the request. It also searches the prose of the plans, because a request is phrased in the words of its concern, and a plan that is the work itself has no coverage.

A search gives candidates. A candidate is often narrower than the request, such as the plan of one file the request touches. The agent confirms a candidate by reading concerns, and walks up the tree to the lowest plan whose concern contains the request. It reads that plan together with the `README.md` and `MEMORY.md` of its folder, and whatever else above or below it the work needs.

## A request no plan holds

When no plan holds the request, intake places it. The agent walks down from the top to the lowest plan whose concern contains the request. There it frames a new child plan, with its What & why stated and its Approach `TBD`. A framed plan carries no step, because it is not designed yet.

The place decides what follows, and only one of three things does. An obvious place is framed, and the user is told where it landed. An ambiguous place among known candidates becomes a question in the `QUESTIONS.md` of the likeliest one, and nothing is framed until it is answered. A request with no place at all is asked of the user directly, because no plan exists to hold the question.

## Leaving the tree true

Before it stops, the agent makes the plan folders true. The marker of the plan it worked moves, and the cursor of the folder points at what is next. A change that is visible from the parent moves the marker and the cursor of the parent too. The agent keeps walking up, and stops at the first parent whose own status is unaffected.

A resolved open thread leaves its list, and what it settled goes into the Approach. Only a fact the next agent would get wrong without being told goes into `MEMORY.md`.

## The stamp comes last

Several agents share one working tree, so the agent commits its code and its plans by named path. The work of another agent stays out of the commit. Then the agent stamps coverage, and commits the `coverage.json` it wrote as the last commit.

A stamp records the commit where a plan and its files last agreed, so the work is committed before it is stamped. The stamp vouches for the commits before it. A file committed after its stamp reads as changed, because the plan was checked against an older version of the file. The next stamp settles it.

The agent confirms that no `DRIFT.md` remains. In a project that pushes, the stamp is pushed together with the commits it covers. A clone that gets the commits without their stamp reads them as drift. What recursive planning needs from git is the next page, [Git](/inside/recursive-planning/git).
