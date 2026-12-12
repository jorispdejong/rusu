import tokens from '@rusu/brand/tokens.json';

export type Rgb = [number, number, number];

export interface ToneStop {
  at: number;
  colour: Rgb;
}

export type Tone = ToneStop[];

export const rgbOf = (hex: string): Rgb => [1, 3, 5].map(start => parseInt(hex.slice(start, start + 2), 16)) as Rgb;

export const mixRgb = (from: Rgb, to: Rgb, share: number): Rgb =>
  from.map((channel, index) => channel + (to[index]! - channel) * share) as Rgb;

export const paint = (colour: Rgb, opacity = 1): string =>
  `rgb(${Math.round(colour[0])} ${Math.round(colour[1])} ${Math.round(colour[2])} / ${opacity})`;

export const mixTones = (from: Tone, to: Tone, share: number): Tone =>
  from.map((stop, index) => ({ at: stop.at, colour: mixRgb(stop.colour, to[index]!.colour, share) }));

const light = tokens.colours;
const dark = { ...light, ...tokens.dark };

export const INK = rgbOf(light.ink);
export const BLUE = rgbOf(light.blue);
export const CYAN = rgbOf(light.cyan);
export const MINT = rgbOf(light.mint);
export const CORAL = rgbOf(light.coral);
export const WHITE = rgbOf(light.white);

const PALE = mixRgb(MINT, WHITE, 0.45);

const toneOf = (colours: Rgb[]): Tone => [0, 0.3, 0.65, 1].map((at, index) => ({ at, colour: colours[index]! }));

export const SEA = toneOf([INK, BLUE, CYAN, PALE]);
export const DEEP = toneOf([INK, mixRgb(INK, BLUE, 0.7), BLUE, mixRgb(CYAN, WHITE, 0.3)]);
export const EMBER = toneOf([INK, mixRgb(INK, CORAL, 0.6), CORAL, mixRgb(CORAL, WHITE, 0.7)]);
export const TIDE = toneOf([mixRgb(INK, BLUE, 0.5), CYAN, MINT, mixRgb(MINT, WHITE, 0.7)]);

export const DUSK = toneOf([INK, mixRgb(BLUE, CORAL, 0.45), CORAL, mixRgb(CORAL, WHITE, 0.6)]);
export const LAGOON = toneOf([mixRgb(INK, CYAN, 0.35), CYAN, MINT, mixRgb(MINT, WHITE, 0.8)]);
export const SLATE = toneOf([INK, mixRgb(INK, WHITE, 0.25), mixRgb(INK, WHITE, 0.6), mixRgb(INK, WHITE, 0.9)]);

export interface ThemeColours {
  ground: Rgb;
  ink: Rgb;
  surface: Rgb;
  shadow: Rgb;
  shadowStrength: number;
}

const LIGHT_THEME: ThemeColours = {
  ground: rgbOf(light.ground),
  ink: rgbOf(light.ink),
  surface: rgbOf(light.surface),
  shadow: rgbOf(light.ink),
  shadowStrength: 0.22,
};

const DARK_THEME: ThemeColours = {
  ground: rgbOf(dark.ground),
  ink: rgbOf(dark.ink),
  surface: rgbOf(dark.surface),
  shadow: rgbOf(dark.cyan),
  shadowStrength: 0.2,
};

export const themeOf = (isDark: boolean): ThemeColours => (isDark ? DARK_THEME : LIGHT_THEME);

export const CODE_FONT = `"${tokens.typefaces.code.family}", ${tokens.typefaces.code.fallback}`;
