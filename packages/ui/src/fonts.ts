import { JetBrains_Mono, Manrope, Sora } from 'next/font/google';

export const displayFont = Sora({ weight: ['500', '600'], subsets: ['latin'], display: 'swap' });

export const textFont = Manrope({ weight: ['400', '600', '700'], subsets: ['latin'], display: 'swap' });

export const codeFont = JetBrains_Mono({ weight: ['400', '500', '600'], subsets: ['latin'], display: 'swap' });
