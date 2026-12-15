import tokens from './tokens.json' with { type: 'json' };

export type Colour = keyof typeof tokens.colours;

export type Stop = { colour: Colour; at: number };

export type Typeface = { family: string; weights: number[]; fallback: string };

export type TextSize = { size: number; line: number; tracking?: number };

export const COLOURS: Record<Colour, string> = tokens.colours;

export const DARK_COLOURS: Partial<Record<Colour, string>> = tokens.dark;

export const GRADIENTS: Record<string, Stop[]> = tokens.gradients as Record<string, Stop[]>;

export const TYPEFACES: Record<string, Typeface> = tokens.typefaces;

export const TEXT_SIZES: Record<string, TextSize> = tokens.sizes;
