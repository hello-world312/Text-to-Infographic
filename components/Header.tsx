
import React from 'react';
import { Icon } from './Icon';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="bg-sky-500 p-2 rounded-lg">
          <Icon name="layout-grid" className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
          InfoSnap
        </h1>
      </div>
      <a
        href="https://ai.google.dev/gemini-api/docs"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
      >
        Powered by Gemini
      </a>
    </header>
  );
};
