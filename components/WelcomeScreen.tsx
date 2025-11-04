
import React from 'react';
import { Icon } from './Icon';

export const WelcomeScreen: React.FC = () => {
  return (
    <div className="text-center p-8 max-w-2xl mx-auto animate-fade-in">
      <div className="inline-block bg-sky-500 p-4 rounded-xl mb-6">
        <Icon name="layout-grid" className="w-12 h-12 text-white" />
      </div>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
        Welcome to InfoSnap
      </h2>
      <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
        Turn any text into a beautiful, shareable infographic in seconds. Just paste your content, click generate, and watch the magic happen.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
        <div className="bg-white/5 dark:bg-gray-800/50 p-4 rounded-lg">
          <div className="flex items-center gap-3 mb-2">
            <Icon name="sparkles" className="w-5 h-5 text-sky-400" />
            <h3 className="font-semibold">AI-Powered</h3>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Our AI analyzes your text to extract key points and structure.
          </p>
        </div>
        <div className="bg-white/5 dark:bg-gray-800/50 p-4 rounded-lg">
          <div className="flex items-center gap-3 mb-2">
            <Icon name="image" className="w-5 h-5 text-emerald-400" />
            <h3 className="font-semibold">Instant Visuals</h3>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            No design skills needed. Get a professional-looking infographic instantly.
          </p>
        </div>
        <div className="bg-white/5 dark:bg-gray-800/50 p-4 rounded-lg">
          <div className="flex items-center gap-3 mb-2">
            <Icon name="download" className="w-5 h-5 text-rose-400" />
            <h3 className="font-semibold">Customize & Share</h3>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Tweak colors, fonts, and layouts, then download or share your creation.
          </p>
        </div>
      </div>
    </div>
  );
};
