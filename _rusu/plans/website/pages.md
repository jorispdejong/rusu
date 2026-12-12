# Pages

## What & why

A person who lands on the website decides in a few seconds whether Rusu is for them. The home page has to say what Rusu is, and the install page has to get Rusu into a project. This plan holds what the header, the footer and each page hold, and why. How they look is held by their designs in Paper, which follow the [brand system](../brand/system.md). How the site is built is held by [app.md](app.md).

## Approach

The header, the footer, the home page and the install page are designed in Paper, in the light theme. Every page also comes in a dark theme, which has no design beyond its colours. The designs of the home page and the install page hold only the content between the header and the footer, so a change to the header or the footer is made in one place. The hero of the home page is the exception. It is built in code with no design, as the user asked, and the design of the home page is not its source.

The pages hold to the rules of the [brand system](../brand/system.md) and to every entry in [MEMORY.md](MEMORY.md) and in the [MEMORY.md of the brand](../brand/MEMORY.md).

### The header

The header crowns every page and stays at the top of the window while the page scrolls. It holds the logo, which leads to the home page, and the navigation: Install, Docs, which opens the docs in a new tab, and a switch between the light and the dark theme. At a phone width the navigation folds into a menu that opens over the whole page. A person reaches the install page and the docs from anywhere on the site.

### The footer

The footer is one row below a thin rule in the gradient of the brand. It holds the logo with the headline "The project engine for agents", Install, Docs and a GitHub icon. GitHub is reachable without the address of the repository written out. The footer ends the home page. The install page ends without it until the user asks for it there, and asked about it, the user answered "Not now".

### The home page

The home page is lean. Its figures and its structure carry it, and its paragraphs are short. Its sections are the hero, "What the project holds", "How it works", "In the box" and the closing section.

- **The hero** fills the first screen. It holds the headline "The project engine for agents", the prompt a person gives their agent with a button that copies it, and Install and Docs below the prompt. Beside them stands one large living mark that agents shape. Agents come in cold, each takes the mark one step further and leaves it ready for the next, and a short log names what each did. The mark grows from bare rings into the mark of Rusu and beyond, then seeds the next project and starts over. It carries that agents come and go while the project remains and grows.
- **What the project holds** explains what Rusu is. A project that runs on Rusu holds what an agent needs, and Rusu keeps it ready, so each agent comes in cold, does its part and leaves the project ready for the next, one after another or many at once. The figure is the mark opened up, with four named parts and agents arriving into it: how to work here, from the engine, what is true here and where the work stands, from the project, and how it is built, from the library. The section replaces a separate problem and idea, because in the words of the user "The problem and the idea are part of the same thing to convey".
- **How it works** shows one `rusu` binary on a machine and the many projects that come from it, each one different, with `rusu init` as how a project comes to be. It has no numbered steps and does not explain installing, because the hero leads with the prompt and installing has a page of its own.
- **In the box** names the three parts of Rusu that travel together: the engine, the same in every project, the `rusu` binary with its commands, and the library a project starts from.
- **The closing section** holds "Leave it ready for the next one.", the prompt again with Install and Docs below it, and the mark of Rusu.

### The install page

The install page tells a person, with a light joke, to ask their agent, and holds the prompt with its button that copies it. Below it, for a person who really wants to install by hand, it holds the shell command and the PowerShell command, each with a button that copies it, and what `rusu init`, `rusu upgrade` and `rusu self update` do.

### The page not found

An address the site does not have shows a page that says so, with the headline "Nothing lives here. The project does." and a link back to the home page.

## Steps

- [x] Design the home page and the install page in Paper with the brand.
- [x] Design the header and the footer apart from the home page and the install page.
- [ ] The user reviews the header, the footer and the theme switch.
- [ ] The user reviews the home page and the install page, the hero and the closing section.

## Open threads

- The designs show the desktop width only. The narrow widths have no design.
