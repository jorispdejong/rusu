# Install page

## What & why

A person has to get Rusu into a project by asking an agent. The page also has to make clear that Rusu is made for agents and not for people. This plan holds how the install page is built. What it says and why is held by [pages.md](pages.md). The prompt and the button that copies are held by [prompt.md](prompt.md).

## Approach

The install page renders its opening, the letter to the agent and the section "By hand". The opening rises in on load. The other two rise in as they enter the window.

The opening holds the label, the headline and the prompt of [prompt.md](prompt.md), without Install and Docs below it. A pool of mint lies behind them.

The letter is a rounded gradient panel under its own headline. It is set in the code typeface throughout, because it stands for a Markdown file an agent reads. Its heading carries the `#` of Markdown, which a screen reader skips. The paths it names are `_rusu/PROJECT.md`, `_rusu/docs/` and `_rusu/plans/`. Below the width `sm` each path stands above what it holds.

Agents read along at the left edge of the letter, from the width `lg` up. Each is a coral dot that comes down a fading line and stops at a line of the letter. They take turns with the animation `agent` of `@rusu/ui`. The place of each dot is fixed, so from `lg` up the panel and its lines have fixed heights. The mark opened up stands at the right from the width `xl` up, and turns into place as the letter enters the window. The dots and the mark are hidden from assistive technology.

The section "By hand" stands on the open page. It holds its headline and one line that leads to `docs.rusu.app` in a new tab.

## Steps

- [x] Build the install page from its design.

## Open threads

No open threads yet.
