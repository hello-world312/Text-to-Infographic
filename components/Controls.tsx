
import React from 'react';
import type { CustomizationOptions, ColorPalette, Font, AspectRatio } from '../types';
import { COLOR_PALETTES, FONT_OPTIONS, ASPECT_RATIO_OPTIONS } from '../constants';
import { Icon } from './Icon';

interface ControlsProps {
  textInput: string;
  setTextInput: (text: string) => void;
  customization: CustomizationOptions;
  setCustomization: (options: CustomizationOptions) => void;
  onGenerate: () => void;
  isLoading: boolean;
  infographicExists: boolean;
  onDownload: () => void;
}

const ControlSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="flex flex-col gap-3">
    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{title}</h3>
    {children}
  </div>
);

export const Controls: React.FC<ControlsProps> = ({
  textInput,
  setTextInput,
  customization,
  setCustomization,
  onGenerate,
  isLoading,
  infographicExists,
  onDownload,
}) => {
  const handleOptionChange = <K extends keyof CustomizationOptions,>(key: K, value: CustomizationOptions[K]) => {
    setCustomization({ ...customization, [key]: value });
  };

  return (
    <div className="bg-white dark:bg-gray-800/50 rounded-lg p-5 flex flex-col gap-6 h-full shadow-sm">
      <ControlSection title="1. Paste Your Text">
        <textarea
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          placeholder="Paste your article, notes, or any text here... (up to 10,000 characters)"
          className="w-full h-48 p-3 bg-gray-100 dark:bg-gray-900/50 rounded-md border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition resize-none"
          maxLength={10000}
        />
      </ControlSection>

      <button
        onClick={onGenerate}
        disabled={isLoading || !textInput.trim()}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-sky-600 text-white font-semibold rounded-lg hover:bg-sky-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all transform hover:scale-105 disabled:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-sky-500"
      >
        {isLoading ? (
          <>
            <Icon name="loader" className="w-5 h-5 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Icon name="sparkles" className="w-5 h-5" />
            Generate Infographic
          </>
        )}
      </button>

      <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
      
      <div className={`transition-opacity duration-500 ${infographicExists ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
        <div className="flex flex-col gap-6">
          <ControlSection title="2. Customize Design">
            {/* Color Palette */}
            <div>
              <label className="block text-sm font-medium mb-2">Color Palette</label>
              <div className="grid grid-cols-6 gap-2">
                {COLOR_PALETTES.map((palette) => (
                  <button
                    key={palette.name}
                    onClick={() => handleOptionChange('colorPalette', palette.name)}
                    className={`h-10 w-10 rounded-full ${palette.background} border-2 transition-transform transform hover:scale-110 ${
                      customization.colorPalette === palette.name ? 'border-sky-400 ring-2 ring-sky-400' : 'border-gray-300 dark:border-gray-600'
                    }`}
                    aria-label={`Select ${palette.name} color palette`}
                  />
                ))}
              </div>
            </div>

            {/* Font Style */}
            <div>
              <label className="block text-sm font-medium mb-2">Font Style</label>
              <div className="grid grid-cols-3 gap-2">
                {FONT_OPTIONS.map((font) => (
                  <button
                    key={font.name}
                    onClick={() => handleOptionChange('font', font.name)}
                    className={`px-3 py-2 rounded-md border text-sm font-medium transition-colors ${
                      customization.font === font.name
                        ? 'bg-sky-500 text-white border-sky-500'
                        : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {font.label}
                  </button>
                ))}
              </div>
            </div>

             {/* Aspect Ratio */}
            <div>
              <label className="block text-sm font-medium mb-2">Aspect Ratio</label>
              <div className="grid grid-cols-3 gap-2">
                {ASPECT_RATIO_OPTIONS.map((ratio) => (
                  <button
                    key={ratio.name}
                    onClick={() => handleOptionChange('aspectRatio', ratio.name)}
                    className={`px-3 py-2 rounded-md border text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                      customization.aspectRatio === ratio.name
                        ? 'bg-sky-500 text-white border-sky-500'
                        : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {ratio.label}
                  </button>
                ))}
              </div>
            </div>
          </ControlSection>

          <ControlSection title="3. Export & Share">
            <button
              onClick={onDownload}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-emerald-500"
            >
              <Icon name="download" className="w-5 h-5" />
              Download PNG
            </button>
          </ControlSection>
        </div>
      </div>
    </div>
  );
};
