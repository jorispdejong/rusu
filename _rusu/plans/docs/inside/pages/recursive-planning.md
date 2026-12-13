# Recursive planning

## What & why

Recursive planning is the larger part of the engine, and a person meets it as a long manual. This plan holds the page at `/inside/recursive-planning`, from `content/90-inside/01-recursive-planning/index.md`, with its figures in `src/visual/pages/recursive-planning/`. The manuals it explains are `engine/docs/plans/INSTRUCTIONS.md`, `CODE_BINDING.md`, `SYNC.md` and `cleanup/RUN.md`, and the plans of [recursive planning](../../../engine/recursive-planning/README.md). A session is held by [session.md](session.md), and git by [git.md](git.md).

## Approach

- **A tree of plans** shows an agent reading down the READMEs to the plan of its work. The branches it passes by fade, and a key names the fills.
- **What a plan folder holds** shows the parts of one plan folder.
- **A plan bound to its code** shows coverage: a commit to a covered file flags its plan, and a new stamp settles it. It ends on the new stamp in `coverage.json` and `DRIFT.md` gone.
- **What the detector sees** shows the scan of a program, with no agent in it, that writes `DRIFT.md`, an Uncovered block included.
- **The timeless present** shows that a plan holds only what is true now, while its past stays in git. One version of the plan is bright, and each past version travels into git faded.
- **One place per fact** shows that a fact lives in the plan whose coverage holds the code that carries it, and other plans link there. A change to the code flags that one plan, and every link then leads to the new fact. Why a copy drifts is the lesson of "The home of a fact" on [the page of how to write instructions](how-to-write-instructions.md).
- **A cleanup run** shows a run over one area in the order `cleanup/RUN.md` gives: children before their parent, and each slice through the code pass, the reconcile, the doc pass, the structure, the verify and the close.

## Steps

- [x] Build the page and its figures.

## Open threads

No open threads yet.
