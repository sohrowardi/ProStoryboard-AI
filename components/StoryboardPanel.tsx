import React from 'react';
import type { StoryboardPanelData } from '../types';

interface StoryboardPanelProps {
  panel: StoryboardPanelData;
  onEdit: (panelId: number) => void;
}

const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const EditIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
        <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
    </svg>
);

const StoryboardPanel: React.FC<StoryboardPanelProps> = ({ panel, onEdit }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = panel.imageUrl;
    link.download = `storyboard-panel-${panel.shotNumber}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white border border-gray-300 rounded-lg shadow-sm flex flex-col break-inside-avoid print:shadow-none h-full">
      {/* Image Container */}
      <div className="relative border-b border-gray-300">
        <img src={panel.imageUrl} alt={panel.prompt} className="w-full h-auto aspect-video object-cover rounded-t-lg" />
         <span className="absolute top-1 right-1 bg-black/50 text-white text-xs font-semibold px-1.5 py-0.5 rounded-full backdrop-blur-sm">
          {panel.styleName}
        </span>
      </div>

      {/* Details Container */}
      <div className="p-2 text-sm text-gray-800 flex-grow flex flex-col gap-2">
         {/* Shot Info */}
        <div className="flex justify-between items-center border-b border-gray-200 pb-1">
            <h3 className="font-bold text-gray-900 text-xs">
                SHOT #{panel.shotNumber}
            </h3>
            <p className="text-gray-600 font-medium text-xs">{panel.shotType.toUpperCase()}</p>
        </div>

        {/* Action */}
        <div className="flex-grow">
            <label className="font-bold text-gray-500 text-xs tracking-wider">ACTION</label>
            <p className="mt-1 text-xs">{panel.action || 'N/A'}</p>
        </div>

        {/* Dialogue */}
        <div className="flex-grow">
            <label className="font-bold text-gray-500 text-xs tracking-wider">DIALOGUE</label>
            <p className="mt-1 italic text-xs">{panel.dialogue || 'N/A'}</p>
        </div>
      </div>
      
       {/* Actions Footer */}
       <div className="border-t border-gray-200 bg-gray-50 p-2 flex items-center justify-end space-x-2 rounded-b-lg print:hidden">
          <button
            onClick={() => onEdit(panel.id)}
            title="Edit panel prompt and style"
            className="flex items-center justify-center gap-1 text-xs bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-1 px-3 rounded-md transition duration-200"
          >
            <EditIcon />
            Edit
          </button>
          <button
            onClick={handleDownload}
            title="Download this panel as a PNG"
            className="flex items-center justify-center gap-1 text-xs bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-1 px-3 rounded-md transition duration-200"
          >
            <DownloadIcon />
            Download
          </button>
        </div>
    </div>
  );
};

export default StoryboardPanel;