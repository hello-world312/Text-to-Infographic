
import React, { forwardRef } from 'react';
import type { InfographicData, CustomizationOptions, InfographicBlock } from '../types';
import { COLOR_PALETTES, FONT_OPTIONS, ASPECT_RATIO_OPTIONS } from '../constants';
import { Icon } from './Icon';

interface InfographicPreviewProps {
  data: InfographicData;
  options: CustomizationOptions;
}

const Block: React.FC<{ block: InfographicBlock; palette: typeof COLOR_PALETTES[0] }> = ({ block, palette }) => {
  const iconName = block.icon?.toLowerCase() || 'default';
  
  const renderContent = () => {
    switch (block.type) {
      case 'heading':
        return <h2 className={`text-2xl md:text-3xl font-bold ${palette.title}`}>{block.content}</h2>;
      case 'paragraph':
        return <p className={`text-base md:text-lg leading-relaxed ${palette.text}`}>{block.content}</p>;
      case 'list':
        return (
          <ul className="space-y-2">
            {Array.isArray(block.content) && block.content.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className={`mt-1.5 w-2 h-2 rounded-full ${palette.primary} flex-shrink-0`}></div>
                <span className={`${palette.text}`}>{item}</span>
              </li>
            ))}
          </ul>
        );
      case 'quote':
        return (
          <blockquote className={`border-l-4 ${palette.primary.replace('bg-','border-')} pl-4 italic ${palette.text}`}>
            {block.content}
          </blockquote>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex items-start gap-4 animate-fade-in" style={{ animationDelay: '100ms' }}>
      <div className={`p-2 rounded-lg ${palette.primary} ${palette.text}`}>
         <Icon name={iconName} className="w-6 h-6 flex-shrink-0" />
      </div>
      <div className="flex-grow">
        {renderContent()}
      </div>
    </div>
  );
};

export const InfographicPreview = forwardRef<HTMLDivElement, InfographicPreviewProps>(({ data, options }, ref) => {
  const selectedPalette = COLOR_PALETTES.find(p => p.name === options.colorPalette) || COLOR_PALETTES[0];
  const selectedFont = FONT_OPTIONS.find(f => f.name === options.font) || FONT_OPTIONS[0];
  const selectedAspectRatio = ASPECT_RATIO_OPTIONS.find(r => r.name === options.aspectRatio) || ASPECT_RATIO_OPTIONS[0];

  return (
    <div 
        ref={ref}
        className={`w-full max-w-3xl max-h-full overflow-hidden flex flex-col p-8 md:p-12 text-white shadow-2xl rounded-lg transition-all duration-300 ${selectedPalette.background} ${selectedFont.className} ${selectedAspectRatio.className}`}
        style={{
            backgroundColor: data.backgroundColor,
            color: data.textColor
        }}
    >
      <header className="mb-8 md:mb-12 text-center">
        <h1 className={`text-4xl md:text-5xl font-extrabold leading-tight tracking-tighter ${selectedPalette.title}`}>{data.title}</h1>
      </header>
      
      <main className="flex-grow flex flex-col gap-8 overflow-y-auto pr-2">
        {data.blocks.map((block, index) => (
          <Block key={index} block={block} palette={selectedPalette} />
        ))}
      </main>

      <footer className="mt-8 pt-4 border-t border-white/10 text-center text-xs text-white/50">
        Generated with InfoSnap
      </footer>
    </div>
  );
});
