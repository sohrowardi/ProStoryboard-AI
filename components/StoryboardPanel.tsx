import React from 'react';
import type { StoryboardPanelData } from '../types';

interface StoryboardPanelProps {
  panel: StoryboardPanelData;
}

const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);


const StoryboardPanel: React.FC<StoryboardPanelProps> = ({ panel }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = panel.imageUrl;
    link.download = `storyboard-panel-${panel.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="group relative bg-slate-800 border border-slate-700 rounded-lg overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105">
      <img src={panel.imageUrl} alt={panel.prompt} className="w-full h-auto aspect-video object-cover" />
      <span className="absolute top-2 right-2 bg-black/60 text-white text-xs font-semibold px-2 py-1 rounded-full backdrop-blur-sm">
        {panel.styleName}
      </span>
      <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-sm text-slate-300 text-center mb-4 max-h-24 overflow-y-auto">{panel.prompt}</p>
        <button
          onClick={handleDownload}
          className="flex items-center justify-center bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
        >
          <DownloadIcon />
          Download PNG
        </button>
      </div>
    </div>
  );
};

export default StoryboardPanel;
