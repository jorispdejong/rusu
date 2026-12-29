# Taking in a request

A request is a feature or a bug stated without saying which plan it belongs to. "Add separate pages for trash, uploads and library" is one. "Fix the bug in cancelling a file upload" is another. Intake finds where in the tree the request belongs and frames it there as a new plan, so ordinary plan work can take over. The person making the request need not know the tree.

Intake does two things in order: place, then frame.

A request maps to a set of places, and the set usually has one member. A cross-cutting request has several, because its parts are separate concerns that the tree keeps in different subtrees. Wherever this manual says "the place", it means each place.

## 1. Place

**Search coverage for candidate plans.**

```
rusu plans find <term...> [--under <folder>] [--limit N]
```

It searches every `coverage.json` for plans whose covered files match the terms. It prints them ranked by overlap, each with its plan path and the matching files. Take the terms from the request, such as `rusu plans find upload cancel`. The command is read-only.

**Search the plan prose too.** `rusu plans find` matches file paths only. A request is phrased in the language of the concern, and a plan often describes its concern in words its file names do not echo. A plan that is the work itself has no coverage at all. So also search the `.md` files under `_rusu/plans/` for the same terms. A term that matches neither paths nor prose signals that this part of the request may be new.

**Confirm a candidate by reading concerns.** The candidates say where to look. For the top candidate, read its What & why, and walk up through its ancestors until you reach the lowest plan whose concern contains the request. That plan is a place. Walk one level down when a child fits more tightly. Concerns decide this and cursors do not, because a request can belong under a plan nobody is working.

**When both searches return nothing,** walk from the top. Start at `_rusu/plans/README.md`, read its What & why, descend into the child whose concern contains the request, and repeat until no child contains it. The plan you stop at is a place.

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
2. **Create the child.** It is a plan `.md` file, or a plan folder with its `README.md` and `MEMORY.md`. The empty files are in [files/TEMPLATES.md](files/TEMPLATES.md). State What & why from the request: what is asked and why it matters. Leave the Approach as `TBD`. The child gets no step. Its `TBD` Approach says it is not designed yet, and what to research goes under its Open threads.
3. **For a large concern, raise its design forks now.** Ask the decisions that must be settled before anyone carves the folder deeper, each as a question about the folder. A large concern earns its questions from its scale, even when its place was never in doubt. A small concern skips this.
4. **Point the parent's cursor** at the new child when work goes there next.

**For a split request, link the framed plans to each other.** Each one's What & why names the others as parts of the same request.

**Frame the problem and stop.** Intake states what is missing or broken and why. It proposes no approach unless the user asks for one. Raising a design fork states a crossroad and its directions, and picks none.

## An idea

Some requests only ask whether a thing is worth doing. "Exports could carry page numbers" is such an idea, and "add page numbers to exports" is a request to build. An idea that is written down as work to do reads as a decision nobody made.

- **An idea is placed and framed like any request, to be weighed.** Its plan states the idea as a question, such as "Whether exports carry page numbers, because long exports are hard to cite". The research lives in that plan.
- **Whether an idea is pursued is the user's decision.** It is a question about that plan, and nothing is built until it is answered.
- **An idea the user turns down leaves the plan folders.** Its plan and its line in the parent are removed. A reason the next agent would otherwise trip over is one entry in the `MEMORY.md` of the parent.

## When to confirm

- **An obvious place.** Place it, frame it, and tell the user where it landed and how it was split.
- **An ambiguous place among known candidates.** The exact plan, the altitude or the split is a real decision. Ask it as a question about the most likely candidate, and frame nothing until it is answered.
- **No place at all.** Deciding where it goes is itself the question, or the request is too vague to attach anywhere. No plan exists to hold the question, so it is a question about no plan. Pose the one question that would pin the concern down. A plan is never carved from a guess.

## When you are done

The request lives as a framed plan at each place it belongs. The parent lists it, the cursor points at it when it is next, and it states What & why with a `TBD` Approach. It carries no step. The line of a plan folder in the parent is `[!]` while a design fork of it waits for the user.
