# UI

## What & why

Both sites show the same brand: its colours, its typefaces, its mark and its header. Written into each site, they drift from each other and from the brand. This plan holds `packages/ui`, what both sites show. The values of the brand are held by [tokens.md](../brand/tokens.md), and the files of the mark by [kit.md](../brand/logo/kit.md). What only one site shows stays in that site.

## Approach

`packages/ui` is the package `@rusu/ui`. Each thing it offers is one entry in its `exports`, and an app imports that one file.

### The theme

`styles/theme.css` is the theme an app imports after Tailwind itself.

- It imports the stylesheet of the brand tokens, which sets the custom properties.
- It registers each colour, each typeface and each text size of the tokens with Tailwind, under the name the token has. So `text-ink`, `bg-blue/10`, `font-display` and `text-body` exist, and each reads the property of the brand.
- It clears the palette, the font families and the text sizes Tailwind ships. A class such as `text-red-500` or `text-sm` produces nothing.
- It tells Tailwind to read the source of this package for class names, so a class used only in a shared component reaches the stylesheet of the app.
- It binds the variant `dark` to an element under a root with `data-theme='dark'`, and sets the colour scheme of the browser to dark there and to light everywhere else. An app that never sets the attribute stays light.
- It sets the body to the ground colour, the ink colour and the text typeface, and code elements to the code typeface.
- It gives every element that has the focus of a keyboard a blue outline of 2 pixels, 3 pixels away from it.
- It sets `--site-header-height`, the height of the header at rest: 4rem, and 5.875rem from the width `lg` up. A part that sits under the header or stays in view below it reads this value.
- It tints a selection of text with cyan.
- It stops the page from scrolling while a dialog is open.
- It animates the `SiteMenu` as it opens: the menu fades in, and its links rise in one after another. A reader who asked for reduced motion sees it open at once.

A test reads the names of the colours, typefaces and text sizes from the stylesheet of the tokens and from the theme, and fails when the two lists differ. So a token added to the brand cannot be forgotten in the theme.

### The fonts

`fonts.ts` loads Sora, Manrope and JetBrains Mono through `next/font/google`, each with the weights the tokens name and the Latin subset. Next.js serves the font files from the site itself. The family names it registers are the ones the tokens use, so importing the file once in a root layout makes every `font-*` class work. The file exports each font for a use that needs its class name.

### The components

- **`Logo`** is the mark beside the wordmark "rusu", as one link. The mark is the shaded mark of the kit without bridges, at 38 pixels, so the same file stands on the light and the dark ground. The wordmark is the `Wordmark`, 15 pixels tall. The link is named "Rusu" for a screen reader, and the image of the mark carries no text of its own. A caller gives the address the logo leads to. On hover the mark turns a quarter turn.
- **`Wordmark`** draws the [wordmark](../brand/logo/wordmark.md) in the colour of the text around it. It is hidden from assistive technology, so a caller names it in text of its own. A caller sets its size.
- **`SiteHeader`** is the header of a site. It stays at the top of the window, `--site-header-height` tall, and holds the logo at the left and a navigation named "Main" at the right, on one content edge of at most 1440 pixels. At rest it has no ground and no rule. Once the page has scrolled 24 pixels, a ground of the page colour fades in behind it, blurred and slightly see-through, with a faint rule below, and from the width `lg` up the header shrinks to 68 pixels. Below the width `sm` the navigation is hidden, and a button with three lines, named "Open the menu", opens the menu in its place. A caller gives the address of the logo, the links of the navigation and the links of the menu.
- **`SiteMenu`** is the menu of `SiteHeader`, which imports it inside the package. It is not an entry of the `exports`. It is the button with three lines, hidden from the width `sm` up, and the menu it opens. The menu is a modal dialog named "Menu" that covers the whole screen in the ground colour. It repeats the logo at the top with a button that closes it, named "Close the menu", and holds a navigation named "Main" with the links the caller gives, set large in the display typeface in Medium. A click on a link, a change of page or the key Escape closes it. A caller gives the address of the logo and the links.
- **`ThemeSwitch`** is a button that moves to the other theme by setting `data-theme` on the root element, and keeps the choice in local storage under `theme`. It shows a sun in the light theme and a moon in the dark theme, which turn and grow into each other, and it is named "Switch between the light and the dark theme" for a screen reader. Where the browser can, the whole page crossfades into the other theme, unless the reader asked for reduced motion. A labelled switch, for the menu of the website, reads "Dark theme" or "Light theme" after the theme it moves to, beside a smaller icon.
- **`THEME_SCRIPT`** in `theme-script.ts` is the text of a small script an app runs in the head of its root layout, before the page paints. It sets `data-theme` on the root element to the theme last chosen, kept in local storage under `theme`, and otherwise to the colour scheme the system prefers. When storage cannot be read, the page is light. The root element of an app that runs it suppresses the warning of a hydration mismatch, since the attribute is set before React runs.
- **`SCRIPT_FAILURE_WATCH`** in `script-failure.ts` is the text of a second small script for the head. When a script fails to load before the page has finished loading, it sets `data-scripts='failed'` on the root element. Whatever waits for a script then stands in place.
- **`SiteName`** states the name and the address of a site as structured data, for the result of a search engine.
- **`ExternalLink`** is a link that opens a new tab. It shows an arrow pointing up and to the right after its text, sized to the text, and tells a screen reader that it opens a new tab. On hover the arrow moves a little up and to the right. A page may style the arrow, for example to show it only on hover.
- **`GitHubLink`** is the mark of GitHub alone, as a link that opens a new tab. The mark is 20 pixels wide inside a target of 40 pixels, and turns blue on hover. The link is named "GitHub (opens in a new tab)" for a screen reader. A caller gives the address, and may set another size.

`cn` in `class-names.ts` joins class names and lets a later Tailwind class win over an earlier one that sets the same property. It knows the names of the text sizes, so `text-small` beside `text-ink` is a size beside a colour and both stay. A test holds it to the sizes of the tokens.

### The motion

Both sites move with the same easings and durations, because the figures of the docs, built from [figure-kit/](../docs/site/figure-kit/README.md), are held to the motion of the website. So the motion lives here, and neither site keeps a copy.

`motion/motion.css` is the stylesheet of the motion, which an app imports after the theme.

- It registers the easings `settle` and `spring` with Tailwind.
- It registers the animations `rise`, `drift`, `breathe`, `turn`, `blink`, `flow` and `agent`. `rise` lifts a part 28 pixels into place as it fades in. `drift` moves a part back and forth, by an offset, a turn and a period a part may set through custom properties.
- It adds the variant `waiting`, which applies inside a `Reveal` that is not shown yet, or inside any element that marks itself the way a `Reveal` does, as the player of a figure of the docs does. It applies only while scripts run, none has failed to load and the reader has not asked for reduced motion, so without either a part stands in place from the start.
- It keeps the height of the header free above a part the page scrolls to, and draws no highlight where a finger taps.
- It pauses every animation inside a `Reveal` that is out of view.
- For a reader who asked for reduced motion, every animation and transition ends at once, plays a single time and waits for nothing.

A part that rises in as it enters the window stands inside a `Reveal`, from `motion/reveal.tsx`. A `Reveal` that stands in the window when the page loads is shown from the start, so nothing a reader already sees waits for a script. One further down waits once scripts run. It marks itself shown when its top passes 85% of the height of the window, and never hides again. Until then, `waiting` holds its parts where they start, such as lowered and transparent or a line undrawn, and each part moves to its place with its own delay.

`motion/rise.ts` holds the classes and delays a part takes. `RISE` raises a part into place inside a `Reveal`. `LIFT` lifts a part a little on hover. `after` delays a part by a number of milliseconds, and `staggered` delays the parts of a row 90 milliseconds apart.

The canvas and the drawing of the moving mark on both sites are held by [moving-mark.md](moving-mark.md).

## Steps

- [x] Build the theme, the fonts, the logo, the header and the external link.
- [x] Keep the header in view, with a menu at a phone width.
- [x] Build the theme switch and the script that sets the theme before the page paints.
- [x] Share the motion of the website with both sites.

## Open threads

No open threads yet.
