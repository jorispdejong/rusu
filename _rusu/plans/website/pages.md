# Pages

## What & why

A person who lands on the website decides in a few seconds whether Rusu is for them. The home page has to say what Rusu is. The install page has to get Rusu into a project. This plan holds what each page says, and why. How they look is held by their designs in Paper, which follow the [brand system](../brand/system.md). How the pages are built is held by the plans beside this one.

## Approach

The header, the footer, the home page and the install page are designed in Paper. Every page also comes in a dark theme, which has no design beyond its colours. The designs of the home page and the install page hold only the content between the header and the footer. So a change to the header or the footer is made in one place. The hero of the home page is the exception. It is built in code with no design, as the user asked. The design of the home page is not its source. Its values are held by [home.md](home.md) and [hero-mark.md](hero-mark.md).

A page takes its sizes, colours and text from its design, which shows the light theme at the desktop width. Below the desktop width, a page follows the properties under Responsive behavior in [website-ui.md](../../conventions/website-ui.md), with no design of its own.

The pages hold to the rules of the [brand system](../brand/system.md) and to every entry in [MEMORY.md](MEMORY.md) and in the [MEMORY.md of the brand](../brand/MEMORY.md).

### The header

The header crowns every page, so a person reaches the install page and the docs from anywhere on the site. What it holds is in [shell.md](shell.md).

### The footer

The footer ends the home page with the ways onward of the header and a way to the repository on GitHub. What it holds is in [shell.md](shell.md).

### The home page

The home page is lean. Its figures and its structure carry it, and its paragraphs are short.

- **The hero** holds the name "rusu" very large, the headline "The project engine for agents" below it, the prompt a person gives their agent, and Install and Docs below the prompt. Beside them stands one large living mark that agents shape, as [hero-mark.md](hero-mark.md) holds. It shows that agents come and go while the project remains and grows.
- **What the project holds** explains what Rusu is. A project that runs on Rusu holds what an agent needs, and Rusu keeps it ready. Each agent comes in cold, does its part and leaves the project ready for the next. Agents come one after another or many at once. The figure is the mark opened up, with agents arriving into it. Its four named parts are how to work here, what is true here, where the work stands and how it is built. The first comes from the engine, the middle two from the project and the last from the library.
- **How it works** shows one `rusu` binary on a machine and the many projects that come from it, each one different, with `rusu init` as how a project comes to be.
- **In the box** names the three parts of Rusu that travel together. They are the engine, which is the same in every project, the `rusu` binary with its commands, and the library a project starts from.
- **The closing section** holds "Leave it ready for the next one.", the prompt again with Install and Docs below it, and the mark of Rusu.

### The install page

The install page conveys that Rusu is made for agents and not for people. It holds no command.

- **The opening** holds the headline "Don't install it. Ask your agent to." and the prompt.
- **The letter** tells the person "You can stop reading here. The rest is for your agent." Below it stands a short letter written to the agent. The letter says that an agent starts every session knowing nothing, and that Rusu is a folder that catches it up. It names what the folder holds, and asks the agent to leave it true for the next one.
- **By hand** asks "Really want to do it yourself?" and sends that person to `docs.rusu.app`, which holds the commands.

### The page not found

An address the site does not have shows a page that says so. It is the page both sites share, as [not-found.md](../workspace/not-found.md) holds, with a link back to the home page.

## Steps

- [x] Design the home page and the install page in Paper with the brand.
- [x] Design the header and the footer apart from the home page and the install page.
- [!] The user reviews the header, the footer and the theme switch. Awaiting the action "Review the website of Rusu", `b90ee30e-719d-41b3-9899-de4d269ba86e`.
- [!] The user reviews the home page and the install page, the hero and the closing section. Awaiting the action "Review the website of Rusu", `b90ee30e-719d-41b3-9899-de4d269ba86e`.

## Open threads

No open threads yet.
