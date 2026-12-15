import { readFileSync } from 'node:fs';

export type Shape = { offset: number; swing: number; long: number; short: number; twist: number; above: number; trim: number };

export type MarkSettings = Shape & { gap: number; view: number };

export const SETTINGS = JSON.parse(readFileSync(new URL('./settings.json', import.meta.url), 'utf8')) as MarkSettings;

export const HOME: Shape = { offset: SETTINGS.offset, swing: SETTINGS.swing, long: SETTINGS.long, short: SETTINGS.short, twist: SETTINGS.twist, above: SETTINGS.above, trim: SETTINGS.trim };
