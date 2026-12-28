# In depth

## What & why

A page of For humans points to the pages below it with a contents list under the heading In depth. A page that only leads to the pages below it holds nothing but prose and that list. A person looks at figures and skips prose, as [MEMORY.md](MEMORY.md) holds. So on such a page the In depth section is all a person gets. This plan holds the In depth section. The plan of each page holds the contents of its list.

## Approach

The section is a set of entries, one per page below, in reading order. An entry holds a small picture, the title of its page and the short line of the list, and the whole entry is the link.

**The picture is a map with one part lit.** It shows the example project of the section, the same in every entry. The part the page below is about is lit in the colour of its owner and carries its name. The project's own work is lit without a name. The places around it, such as the project and `_rusu/`, keep their name in a softer ink. Every other part is a faint, unnamed shape. So the picture says only where the next page stands in the whole. What that page explains stays on that page, as [MEMORY.md](MEMORY.md) asks of a contents list.

The map has one view per level of the tree. An entry uses the closest view that holds its subject.

- **Around the project.** It shows the project, `_rusu/` inside it, and what lies outside. These entries use it.
    - The first page.
    - Communication with the user and Sharing the project, because the user and the agents stand outside the project. Communication with the user shows an arrow from each of the two to the other.
    - The library, which lights the library beside the project, with an arrow into `_rusu/`.
    - Installation, which lights the source of Rusu alone.
    - Add to project, which lights `_rusu/` with an arrow from the source into it.
    - New project, which lights `_rusu/` beside empty work.
    - Existing project, which lights the project's own work.
    - Upgrade, which lights a newer version above the source, with an arrow into the project.
- **Inside `_rusu/`.** It shows the plan folders beside the stack of instructions, with `AGENTS.md` outside the folder. What a project holds, Using it, The plan folders, The project instructions and Keeping the instructions true use it. So do the first two entries of Maintaining it.
- **Inside the engine.** It shows the git hook, the manuals and the commands. The engine uses it.
- **Inside one plan folder.** It shows `payments/` with its files, beside the code. Keeping the plans true uses it.

An entry about an agent at work carries the coral agent, with its tail where the agent walks. An entry about something kept true carries the mint check.

**The rows are always full.** A number of entries that divides by three stands three to a row. Any other number stands two to a row, and an entry left over fills a row of its own. One entry alone is a wide card with its words beside the picture. Where three do not fit side by side, as on a tablet, they stand two to a row in the same way. On a phone the entries stand under each other. The picture keeps one size everywhere, so its text is never smaller than 12 pixels.

**An entry that is pointed at or has the focus** gets a blue border and a blue title.

The list stays a Markdown list, so the `.md` address of a page serves the same text. The page shows the entries in its place, right under the heading. The line of each entry starts with a capital. The section spans the main area as a figure does, on every page that has it. A sentence that follows the list stays prose.

The code lives in `src/visual/pages/for-humans/in-depth/`, and the parts and views of the map in its folder `map/`. A picture is named by the address of the page it leads to. These fail the build, with the address in the message.

- an entry whose page has no picture
- a picture for a page the docs lack
- an entry that is not a link, a colon and a line
- a heading In depth without a list under it

## Steps

- [x] Design the section for every page that has it.
- [x] Build the entries and the views of the map, in both themes and at a phone width.

## Open threads

- Whether the pictures move, such as the agent walking in one entry at a time, is open.
