
export type ColorPalette = 'sky' | 'teal' | 'rose' | 'amber' | 'violet' | 'gray';
export type Font = 'sans' | 'serif' | 'mono';
export type AspectRatio = '1:1' | '9:16' | '16:9';

export interface CustomizationOptions {
  colorPalette: ColorPalette;
  font: Font;
  aspectRatio: AspectRatio;
}

export type InfographicBlockType = 'title' | 'heading' | 'paragraph' | 'list' | 'quote';

export interface InfographicBlock {
  type: InfographicBlockType;
  content: string | string[];
  icon?: string;
}

export interface InfographicData {
  title: string;
  blocks: InfographicBlock[];
  backgroundColor: string;
  textColor: string;
}
