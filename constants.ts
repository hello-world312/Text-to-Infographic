
import type { ColorPalette, Font, AspectRatio } from './types';

export const COLOR_PALETTES: { name: ColorPalette; primary: string; secondary: string; background: string; text: string; title: string; }[] = [
  { name: 'sky', primary: 'bg-sky-500', secondary: 'text-sky-400', background: 'bg-sky-950', text: 'text-sky-100', title: 'text-white' },
  { name: 'teal', primary: 'bg-teal-500', secondary: 'text-teal-400', background: 'bg-teal-950', text: 'text-teal-100', title: 'text-white' },
  { name: 'rose', primary: 'bg-rose-500', secondary: 'text-rose-400', background: 'bg-rose-950', text: 'text-rose-100', title: 'text-white' },
  { name: 'amber', primary: 'bg-amber-500', secondary: 'text-amber-400', background: 'bg-amber-950', text: 'text-amber-100', title: 'text-white' },
  { name: 'violet', primary: 'bg-violet-500', secondary: 'text-violet-400', background: 'bg-violet-950', text: 'text-violet-100', title: 'text-white' },
  { name: 'gray', primary: 'bg-gray-400', secondary: 'text-gray-400', background: 'bg-gray-900', text: 'text-gray-200', title: 'text-white' },
];

export const FONT_OPTIONS: { name: Font; className: string; label: string; }[] = [
  { name: 'sans', className: 'font-sans', label: 'Inter' },
  { name: 'serif', className: 'font-serif', label: 'Lora' },
  { name: 'mono', className: 'font-mono', label: 'Roboto Mono' },
];

export const ASPECT_RATIO_OPTIONS: { name: AspectRatio; className: string; label: string; }[] = [
    { name: '1:1', className: 'aspect-square', label: 'Square' },
    { name: '9:16', className: 'aspect-[9/16]', label: 'Portrait' },
    { name: '16:9', className: 'aspect-[16/9]', label: 'Landscape' },
];
