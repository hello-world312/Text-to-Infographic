
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { toPng } from 'html-to-image';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { InfographicPreview } from './components/InfographicPreview';
import { generateInfographic } from './services/geminiService';
import type { InfographicData, CustomizationOptions, AspectRatio } from './types';
import { Loader } from './components/Loader';
import { Icon } from './components/Icon';
import { WelcomeScreen } from './components/WelcomeScreen';

const App: React.FC = () => {
  const [textInput, setTextInput] = useState<string>('');
  const [infographicData, setInfographicData] = useState<InfographicData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [customization, setCustomization] = useState<CustomizationOptions>({
    colorPalette: 'sky',
    font: 'sans',
    aspectRatio: '1:1',
  });
  const [showWelcome, setShowWelcome] = useState(true);

  const infographicRef = useRef<HTMLDivElement>(null);

  const handleGenerate = useCallback(async () => {
    if (!textInput.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);
    setInfographicData(null);
    setShowWelcome(false);

    try {
      const data = await generateInfographic(textInput);
      setInfographicData(data);
    } catch (err) {
      console.error(err);
      setError('Failed to generate infographic. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [textInput, isLoading]);

  const handleDownload = useCallback(() => {
    if (!infographicRef.current) return;

    const aspectRatioMap: Record<AspectRatio, { width: number; height: number }> = {
      '1:1': { width: 1080, height: 1080 },
      '9:16': { width: 1080, height: 1920 },
      '16:9': { width: 1920, height: 1080 },
    };
    const { width, height } = aspectRatioMap[customization.aspectRatio];

    toPng(infographicRef.current, { cacheBust: true, width, height, quality: 0.95 })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = 'infographic.png';
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('Failed to download image', err);
        setError('Could not download image. Please try again.');
      });
  }, [customization.aspectRatio]);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-gray-900">
      <Header />
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6 h-full">
        {/* Left Panel: Controls */}
        <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-6">
          <Controls 
            textInput={textInput}
            setTextInput={setTextInput}
            customization={customization}
            setCustomization={setCustomization}
            onGenerate={handleGenerate}
            isLoading={isLoading}
            infographicExists={!!infographicData}
            onDownload={handleDownload}
          />
        </div>

        {/* Right Panel: Preview */}
        <div className="lg:col-span-8 xl:col-span-9 bg-gray-200 dark:bg-black/20 rounded-lg flex items-center justify-center p-4 sm:p-8 min-h-[60vh] lg:min-h-0">
          {isLoading && <Loader />}
          {error && !isLoading && (
            <div className="text-center text-red-500 flex flex-col items-center gap-4">
              <Icon name="alert-triangle" className="w-12 h-12" />
              <p className="font-semibold">An Error Occurred</p>
              <p className="text-sm">{error}</p>
            </div>
          )}
          {!isLoading && !error && infographicData && (
             <div className="animate-fade-in w-full h-full flex items-center justify-center">
                <InfographicPreview ref={infographicRef} data={infographicData} options={customization} />
            </div>
          )}
           {!isLoading && !error && !infographicData && showWelcome && (
            <WelcomeScreen />
          )}
           {!isLoading && !error && !infographicData && !showWelcome && (
            <div className="text-center text-gray-500 dark:text-gray-400 flex flex-col items-center gap-4">
               <Icon name="image" className="w-16 h-16" />
               <p className="font-semibold">Your infographic will appear here</p>
            </div>
           )}
        </div>
      </main>
    </div>
  );
};

export default App;
