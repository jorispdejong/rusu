import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const TEXT_SIZES = ['body', 'small', 'label'];

const mergeClasses = extendTailwindMerge({ extend: { theme: { text: TEXT_SIZES } } });

export const cn = (...inputs: ClassValue[]): string => mergeClasses(clsx(inputs));
