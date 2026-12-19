# In depth

## What & why

A page of For humans points to the pages below it with a contents list under the heading In depth. The pages What a project holds, Using it, Maintaining it and Keeping the plans true hold only prose and that list. A person looks at figures and does not read prose, as the [README](README.md) of the section holds, so on these four pages the In depth section is all a person gets. Asked whether they get a figure of their own, the user said "No". This plan holds the In depth section. The contents of each list are held by the plan of its page.

## Approach

The section is a set of entries, one per page below, in reading order. An entry holds a small picture, the title of its page and the short line of the list, and the whole entry is the link.

**The picture is a map with one part lit.** It shows the example project of the section, the same in every entry. The part the page below is about is lit in the colour of its owner and carries its name. Every other part is a faint, unnamed shape. So the picture says where the next page stands in the whole, and it explains nothing of that page, as the [MEMORY.md](MEMORY.md) of the section asks of a contents list.

The map has one view per level of the tree. An entry uses the closest view that holds its subject.

- **Around the project.** It shows the project, `_rusu/` inside it, and what lies outside. The first page uses it, and so do Questions, Communication with the user and Sharing the project, because the user and the agents stand outside the project. Installation, Add to project and the pages below Add to project use it too. Their entries show the source of Rusu beside the project, or the project's own work. Installation lights the source alone, and Add to project lights `_rusu/` with an arrow from the source into it. New project lights `_rusu/` beside empty work, Existing project lights the work, and Upgrade lights a newer version above the source with an arrow into the project.
- **Inside `_rusu/`.** It shows the plan folders beside the stack of instructions, with `AGENTS.md` outside the folder. What a project holds, Using it, The plan folders, The project instructions and Keeping the instructions true use it, with the first two entries of Maintaining it.
- **Inside the engine.** It shows the git hook, the manuals and the commands. The engine uses it.
- **Inside one plan folder.** It shows `payments/` with its files, beside the code. Keeping the plans true uses it.

An entry about an agent at work carries the coral agent and its tail. An entry about something kept true carries the mint check.

**The rows are always full.** Two or four entries stand two to a row, and three or six stand three to a row. One entry alone is a wide card with its words beside the picture. Where three do not fit next to each other, as on a tablet, they stand two to a row, and an entry left over takes a row of its own at full width. On a phone the entries stand under each other. The picture keeps one size everywhere, so its text is never smaller than 12 pixels.

**An entry that is pointed at or has the focus** gets a blue border and a blue title.

The list stays a Markdown list, so the `.md` address of a page serves the same text. The page shows the entries in its place, right under the heading, and starts the line of each entry with a capital. The section spans the main area as a figure does, also on the pages that hold nothing but this list. A sentence that follows the list stays prose.

The code lives in `src/visual/pages/for-humans/in-depth/`, and the parts and views of the map in its folder `map/`. A picture is named by the address of the page it leads to. These fail the build, with the address in the message:

- an entry whose page has no picture
- a picture for a page the docs lack
- an entry that is not a link, a colon and a line
- a heading In depth without a list under it

## Steps

- [x] Design the section for every page that has it.
- [x] Build the entries and the views of the map, in both themes and at a phone width.

## Open threads

- Whether the pictures move, such as the agent walking in one entry at a time, is open.
