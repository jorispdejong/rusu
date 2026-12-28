# How projects hold the rule that a design comes first

Four projects of the maintainer hold rules on design, read in their own repositories. In this repository they are the section What a person sees is designed before it is built of [PROJECT.md](../../../PROJECT.md), with [paper.md](../../../conventions/paper.md) and [ux-research.md](../../../conventions/ux-research.md). Three of the projects draw in Paper. The fourth has a rule on research and none on drawing.

## What the three that draw hold alike

- A change to what a screen looks like or how it behaves is designed before it is built. A code change that leaves every screen looking and behaving the same needs no design.
- The step needs the design tool. When an agent cannot reach the tool, the step is skipped and the change goes straight to code.
- The part is searched for in the design file before it is designed, and every part is drawn in exactly one place.
- A drawing that no longer matches the code is redrawn from the code before a design starts on it.
- The maker reviews the finished design once, on screenshots, before any code is written.
- A plan never names a design file, a page or a board, because a design changes without a commit.

Each of the three states the rule itself in a file that every session reads. The names of files, pages and boards, the tokens and the faults of the tool stand in the manual on Paper.

## Where they differ

- **The yes of the user.** In two projects a design waits for no yes. In this repository the plan of the work says whether it does.
- **The research.** Two of the three have a separate text on it, and so does the fourth project. One has none.
- **The sizes.** One project draws every part for the phone and the desktop. The others draw a part as wide as it renders.
- **The states.** The project without a drawing rule lists the states a screen can be in, such as empty, one item, too many items, loading and error. Each is designed or recorded as unreachable.

## What an agent can do in a design tool

- **Paper.** An agent reads and writes a file through its MCP server, which runs with the desktop app or in the cloud ([Paper](https://paper.design/docs/mcp)).
- **Figma.** An agent creates and edits content in a file through the remote MCP server. It needs edit access and a paid or education plan ([Figma](https://developers.figma.com/docs/figma-mcp-server/write-to-canvas)). The page of Paper calls the server of Figma read-only, which the documentation of Figma contradicts.
