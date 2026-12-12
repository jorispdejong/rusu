# UI

## What & why

Both sites show the same brand: its colours, its typefaces, its mark and its header. Written into each site, they drift from each other and from the brand. This plan holds `packages/ui`, what both sites show. The values of the brand are held by [tokens.md](../brand/tokens.md), and the files of the mark by [kit.md](../brand/logo/kit.md). What only one site shows stays in that site.

## Approach

`packages/ui` is the package `@rusu/ui`. Each thing it offers is one entry in its `exports`, and an app imports that one file.

### The theme

`styles/theme.css` is the theme an app imports after Tailwind itself.

- It imports the stylesheet of the brand tokens, which sets the custom properties.
- It registers each colour and each typeface of the tokens with Tailwind, under the name the token has. So `text-ink`, `bg-blue/10` and `font-display` exist, and each reads the property of the brand.
- It clears the palette and the font families Tailwind ships. A class such as `text-red-500` produces nothing.
- It tells Tailwind to read the source of this package for class names, so a class used only in a shared component reaches the stylesheet of the app.
- It sets the body to the ground colour, the ink colour and the text typeface, and code elements to the code typeface.
- It gives every element that has the focus of a keyboard a blue outline of 2 pixels, 3 pixels away from it.

A test reads the names of the colours and typefaces from the stylesheet of the tokens and from the theme, and fails when the two lists differ. So a token added to the brand cannot be forgotten in the theme.

### The fonts

`fonts.ts` loads Sora, Manrope and JetBrains Mono through `next/font/google`, each with the weights the tokens name and the Latin subset. Next.js serves the font files from the site itself. The family names it registers are the ones the tokens use, so importing the file once in a root layout makes every `font-*` class work. The file exports each font for a use that needs its class name.

### The components

- **`Logo`** is the mark beside the wordmark "rusu", as one link. The mark is the shaded mark of the kit, at 38 pixels. The wordmark is set in the display typeface at 24 pixels, tight. The link is named "Rusu" for a screen reader, and the image of the mark carries no text of its own. A caller gives the address the logo leads to.
- **`SiteHeader`** is the header of a site. It holds the logo at the left and a navigation named "Main" at the right, on one content edge of at most 1440 pixels, with no rule below it. A caller gives the address of the logo and the links of the navigation.
- **`ExternalLink`** is a link that opens a new tab. It shows an arrow pointing up and to the right after its text, sized to the text, and tells a screen reader that it opens a new tab.

`cn` in `class-names.ts` joins class names and lets a later Tailwind class win over an earlier one that sets the same property.

## Steps

- [x] Build the theme, the fonts, the logo, the header and the external link.

## Open threads

No open threads yet.
