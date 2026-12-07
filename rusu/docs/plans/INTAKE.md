# Taking in a request

A request is a feature or a bug stated without saying which plan it belongs to. "Add separate pages for trash, uploads and library" is one. "Fix the bug in cancelling a file upload" is another. Intake finds where in the tree the request belongs and frames it there as a new plan, so ordinary plan work can take over. The person making the request need not know the tree.

Intake does two things in order: place, then frame.

A request maps to a set of places, and the set usually has one member. A cross-cutting request has several, because its parts are separate concerns that the tree keeps in different subtrees. Wherever this manual says "the place", it means each place.

## 1. Place

**Search coverage for candidate plans.** Run this from `rusu/scripts/`.

```
uv run find_plans <term...> [--under <folder>] [--limit N]
```

It searches every `coverage.json` for plans whose covered files match the terms. It prints them ranked by overlap, each with its plan path and the matching files. Take the terms from the request, such as `find_plans upload cancel`. The command is read-only.

**Search the plan prose too.** `find_plans` matches file paths only. A request is phrased in the language of the concern, and a plan often describes its concern in words its file names do not echo. A plan that is the work itself has no coverage at all. So also search the `.md` files under `rusu/plans/` for the same terms. A term that matches neither paths nor prose signals that this part of the request may be new.

**Confirm a candidate by reading concerns.** The candidates say where to look. For the top candidate, read its What & why, and walk up through its ancestors until you reach the lowest plan whose concern contains the request. That plan is a place. Walk one level down when a child fits more tightly. Concerns decide this and cursors do not, because a request can belong under a plan nobody is working.

**When both searches return nothing,** walk from the top. Start at `rusu/plans/README.md`, read its What & why, descend into the child whose concern contains the request, and repeat until no child contains it. The plan you stop at is a place.

**Watch for more than one concern.** The sign is that no single plan contains the whole request, while each part lands cleanly under a different plan. Decompose the request and find the place of each part by the same walk. A request with several concerns is never forced under one plan, because that buries half of it under the wrong concern.

Where a place has no child that fits but the place itself does, the request becomes a new child of it. This is the common case.

## 2. Gauge the scope, then choose the form

Steps 2 and 3 run once per place.

**Gauge how large the part landing here is.**

- **Small.** "Add a dialog for deleting a row." A self-contained sub-area. It is framed as one plan `.md` file, and the next agent can solution it directly.
- **Large.** "Create a chat with an assistant." A concern that will run several folders deep. It is framed as a plan folder, and its major design forks are raised at framing, in step 3.

**Choose the form.** The default is a new child plan. Two exceptions apply only on a clear signal.

- **Fold into an existing plan `.md` file,** when the part plainly continues work that file already scopes. It becomes a new step or a note inside that file.
- **Promote, then add,** when the place is a plan `.md` file that must become a folder to host the part. This is a mechanical reshape, and it is yours to make.

When neither clearly applies, it is a new child plan.

## 3. Frame

The request becomes a new child in the Framed stage.

1. **Add the child to the parent's Plans list** with a `[ ]` marker.
2. **Create the child.** It is a plan `.md` file, or a plan folder with its `README.md` and `MEMORY.md`. The empty files are in [files/TEMPLATES.md](files/TEMPLATES.md). State What & why from the request: what is asked and why it matters. Leave the Approach as `TBD`.
3. **Set the first step of a plan `.md` file.** It is usually `[ ] Research solution directions`. A plan folder gets no step. Its `TBD` Approach says it is not designed yet, and what to research goes under its Open threads.
4. **For a large concern, raise its design forks now.** Write the decisions that must be settled before anyone carves the folder deeper into its `QUESTIONS.md`. Set the folder's line in the parent's Plans list to `[!]`, with the note that points there, and propagate the marker. A large concern earns its questions from its scale, even when its place was never in doubt. A small concern skips this.
5. **Point the parent's cursor** at the new child when work goes there next.

**For a split request, link the framed plans to each other.** Each one's What & why names the others as parts of the same request.

**Frame the problem and stop.** Intake states what is missing or broken and why. It proposes no approach unless the user asks for one. Raising a design fork states a crossroad and its directions, and picks none.

## When to confirm

- **An obvious place.** Place it, frame it, and tell the user where it landed and how it was split.
- **An ambiguous place among known candidates.** The exact plan, the altitude or the split is a real decision. Write the question in the `QUESTIONS.md` of the most likely candidate and frame nothing until it is answered.
- **No place at all.** Deciding where it goes is itself the question, or the request is too vague to attach anywhere. No plan exists to hold the question, so ask the user directly. Pose the one question that would pin the concern down. A plan is never carved from a guess.

[files/QUESTIONS.md](files/QUESTIONS.md) holds the question format.

## When you are done

The request lives as a framed plan at each place it belongs. The parent lists it, the cursor points at it when it is next, and it states What & why with a `TBD` Approach. A plan `.md` file carries a research step marked `[ ]`. A plan folder carries no step, and its line in the parent is `[!]` while it waits on the forks raised in its `QUESTIONS.md`.
