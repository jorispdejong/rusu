# Pages

## What & why

A person who lands on the website decides in a few seconds whether Rusu is for them. The home page has to say what Rusu is, and the install page has to get Rusu into a project. Their look follows the [brand system](../brand/system.md). This plan ends at the design of the pages. How the site is built and hosted is held by the [website](README.md).

## Approach

The pages are the page "website" of the Paper file "rusu". It holds four boards, each 1440 pixels wide and in the light theme, namely "header", "footer", "home" and "install". "header" and "footer" stand above "home", and "install" stands beside "home".

The header and the footer each live on their own board and on no other. The boards "home" and "install" hold only the content between them, so a change to the header or the footer is made in one place.

The pages hold to the rules of the [brand system](../brand/system.md) and to every entry in [MEMORY.md](MEMORY.md) and in the [MEMORY.md of the brand](../brand/MEMORY.md).

### The header

The board "header" holds the navigation. The logo stands at the left, the shaded mark with the wordmark "rusu". At the right stand two text links, Install and Docs, with an arrow pointing up and to the right beside Docs, followed by a theme icon, a small sun in navy ink. The header crowns both the home page and the install page.

### The footer

The board "footer" holds one row below a thin rule in the gradient of the brand, from blue through cyan and mint to coral. The row holds the logo of the header with the headline "The project engine for agents" beside it at the left, and Install, Docs with its arrow, and a GitHub icon at the right. The footer holds no columns of links and no address of the repository. The user asked for GitHub as "an icon somewhere". The footer ends the home page. The install page ends without it until the user asks for it there, and asked about it, the user answered "Not now".

### The home page

The board "home" is lean. Its figures and its structure carry it, and its paragraphs are short. It has no pill above the headline, no note on the platforms, no frosted note over the mark in the hero, no paragraph beside "How it works" or "What is in the box", and no tagline in the footer other than the headline. The user calls the lean home page great. Its sections are the hero, "What the project holds", "How it works", "In the box" and the closing section.

#### The hero Many around the centre

The hero is made with little text and no small extras, from logo files, and carries the idea that every project is different while the engine stays the same, and that agents come and go while the project remains. In the words of the user, "The thing I'm not convinced about is the big logo with the assembly orbit." So no single big mark is the hero, and many marks, each standing for a project, surround the text.

The headline "The project engine for agents" stands centred in the middle of the hero, with no supporting sentence. Below the headline stands the white rounded box of the prompt, holding the prompt "Read docs.rusu.app and add Rusu to my project" with a coral button at the right that reads "Copy", the word the user chose for it. On its top left sits a folder tab, a white tab with rounded top corners that holds the label "Tell your agent" in small blue capitals. The tab joins the box without a seam, and the top-left corner of the box is square where the tab meets it, so the label and the prompt read as one object. Below the box stand two text links, Install with an arrow pointing right and Docs with the arrow pointing up and to the right. The user approved the prompt as the main action of the hero and the install page, and approved the label on its folder tab.

Marks in different sizes are scattered around the text on every side. The marks draw less attention than the text through their size and their line treatments, and no two marks are alike in shape or treatment. Most of them are copies of the ideas on the board "logo — explorations" on the page "brand", described in [explorations.md](../brand/logo/explorations.md), each with the name of its idea. The two large marks take ideas from "Line and texture" in black ink, namely Contours running off the bottom left and Echo at the upper right. The small marks with four loops take hues and textures, namely Ember at the lower right, Dusk above the headline, Plum at the top left, One hue per loop at the bottom and Cut paper at the bottom. The shapes vary through three marks in grey shading from the section "Family", namely Three loops at the top, Slim loops at the upper right beside Echo and Eight at the right, and through a variation with five loops drawn as contour lines at the left, each loop in a line colour of its own, namely navy, blue, cyan, coral and the blue `#2F9FC4`. Two small shaded marks in the blue of the brand stand beside the prompt, one with four loops, and at the lower right, one with three loops. Soft light in mint stands behind the text and soft light in blue at the upper right, and the lower left is plain page ground with no pool of light. In the words of the user, "can you make the many logos a bit less attention heavy?", "No, I meant more like smaller or more outlines, things like that.", about the variations of the mark, "No, look at the page "Logo" in paper and look at all the different variations. Take inspiration.", asked whether to vary the shapes of the marks too, "Yes, also vary the shapes", and, about the hero, "Yes, make it the hero" and "Remove the hue in the bottom left."

#### What the project holds

In the words of the user, "The problem and the idea are part of the same thing to convey". So one section, "What the project holds", stands between the hero and "How it works", in place of a problem and an idea. It explains what Rusu is. Rusu keeps a project ready for agents and tells them how to work in it, so each agent finds its way in, does its part and leaves the project ready for the next, one after another and many at once. It shows Rusu at work once, as [MEMORY.md](MEMORY.md) holds, and that an agent starts every session cold appears in it only as a fact within the explanation.

The section is a figure first, with a few short headlines and labels and no paragraph longer than two lines. The mark is opened up or looked into, to show what a project that runs on Rusu holds for an agent and how those things sit together, with its parts named. It opens with the label "Inside a project", the headline "Agents come and go. The project stays ready." set in two lines, and the sentence "An agent starts every session cold. The project holds what it needs, and Rusu keeps it ready." The headline appears nowhere else in the section. These three stand on the page ground above a card, a rounded panel with the gradient from mint to blue and two pools of light. The card holds everything below them, namely the figure with its four named parts and the closing lines. The user calls the section with its opening above the card great.

#### How it works

The section "How it works" conveys one thing, in the words of the user: "there is a single binary cli that is then used to create many projects with rusu." It shows one `rusu` binary on a machine and the many projects that come from it, each one different, with `rusu init` as how a project comes to be. `rusu upgrade` is not a core part of it, and may appear in "Three parts that travel together.", the section "In the box". The section has no numbered steps and does not explain installing, because the hero leads with the prompt for an agent and installing has a page of its own.

The section holds no card. Its figure and text stand on the page ground, with no rounded panel, gradient panel or frame around them. In the words of the user, "the part of the website above it has a card, so the new design cannot have a card." That part is the card of "What the project holds".

The section is the design Terminal, which the user chose from five alternatives, the others being a source, a stamp, a shelf of folders and a constellation. It opens with the label "One binary, many projects" and the headline "One binary. / Project after project." in two lines, with the sentence "One `rusu` on your machine. Every project it runs in is different. The engine is the same." at the right. Below them, at the left, stands a white terminal window with three small dots in its title bar. In it `rusu init` is typed in five folders, `~/recipes`, `~/billing-api`, `~/thesis`, `~/home-lab` and `~/game-jam`, and a last line `~/next` ends in a coral cursor. From each line a thin blue thread runs right to a shaded project mark, a variation of the logo with a shape and size of its own, among soft pools of mint, cyan and blue light. The user approved Terminal with its headline.

#### The closing section

The home page closes, above the footer, with a rounded card in the blue gradient. At its left stand the headline "Leave it ready for the next one." and, below it, the box of the prompt of the hero, with the label "Tell your agent" on its folder tab and the coral "Copy" button. Below the box stand the text links Install with its arrow pointing right and Docs with its arrow pointing up and to the right. At its right the mark is held in its own open centre, cropped by the card.

### The install page

The board "install" opens with the label "Install", the headline "Don't install it. Ask your agent to." and the sentence "Rusu is made for agents, so let one do the work. It reads the docs, installs Rusu and sets up your project." Below them a card holds the box of the prompt of the hero, with the label "Tell your agent" and the coral "Copy" button, and the line "That is the whole installation. Go make a coffee." Below the card a section labelled "By hand" and headed "Really want to do it yourself?" opens with "Fair enough." It holds the shell command and the PowerShell command, each with a "Copy" button, and `rusu init`, `rusu upgrade` and `rusu self update`.

## Steps

- [x] Design the home page and the install page in Paper with the brand.
- [x] Set the header and the footer each on a board of their own, and remove them from the boards "home" and "install".
- [ ] The user reviews the boards "header" and "footer".
- [ ] The user reviews the page "website", the hero Many around the centre and the closing section.
- [ ] The user reviews the footer and the theme icon.

## Open threads

No open threads yet.
