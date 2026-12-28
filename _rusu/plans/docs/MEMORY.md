# Memory

## The texts of the pages stand outside coverage on purpose

No plan covers a file in `apps/docs/content/`, so a change to a text flags no plan. **Why:** the user chose to leave the texts out, knowing that the plan of a page can then go stale without a sign. **Mistake it prevents:** adding the texts to coverage because they look forgotten, or trusting that drift reports a rewritten page. Whoever changes a text reads the plan of its page in the same session.

## The figures are part of the docs

The figures of For humans and of Ideas stand in `apps/docs`, inside the layout every page of the docs has. **Why:** the user wants their brainstorming and designs in `apps/docs` "under a kind of secondary path, but still obviously part of the docs layout". **Mistake it prevents:** giving the figures a site or a layout of their own, because some of them are the user's own design work.

## The figures are held to the design bar of the website

A figure impresses and feels alive the way the website does, although it stands in documentation. **Why:** the user called the design bar of `apps/website` "really high", and said "I expect the visualizations to blow me away" and "Make it feel alive, the way apps/website is alive." **Mistake it prevents:** settling for a still, plain diagram because it explains the point well enough.

## The README of the repository repeats nothing the docs say

The README on GitHub leads to the docs and explains nothing itself. **Why:** the user rejected a README with a section "What Rusu adds" while the docs explain everything, and said "NO duplication is part of the core idea of Rusu, so we must live by that." **Mistake it prevents:** adding a list of features, the install commands or a section on existing projects to the README because other repositories have them.

## The heading "Installing the cli" in the README keeps its words

The section under it holds only a link to the docs, and the heading stays as it is. **Why:** the runbooks of projects set up with an earlier release link to `#installing-the-cli`, and an upgrade leaves a runbook alone. **Mistake it prevents:** renaming or removing the heading because the section looks redundant, which breaks the link in projects this repository cannot reach.
