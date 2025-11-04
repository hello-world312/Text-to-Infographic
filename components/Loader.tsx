
import React from 'react';
import { Icon } from './Icon';

export const Loader: React.FC = () => {
    const messages = [
        "Analyzing your text...",
        "Extracting key points...",
        "Designing the layout...",
        "Adding visual flair...",
        "Almost ready!"
    ];
    const [message, setMessage] = React.useState(messages[0]);

    React.useEffect(() => {
        let index = 0;
        const intervalId = setInterval(() => {
            index = (index + 1) % messages.length;
            setMessage(messages[index]);
        }, 2000);

        return () => clearInterval(intervalId);
    }, []);


  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center">
      <Icon name="loader" className="w-12 h-12 text-sky-500 animate-spin" />
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Creating Your Infographic</h2>
      <p className="text-gray-600 dark:text-gray-400 transition-opacity duration-500">{message}</p>
    </div>
  );
};
