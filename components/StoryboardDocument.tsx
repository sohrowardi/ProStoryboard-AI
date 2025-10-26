import React from 'react';
import type { StoryboardPanelData } from '../types';
import A4Page from './A4Page';

interface StoryboardDocumentProps {
  pages: StoryboardPanelData[][];
  isGenerating: boolean;
  onEdit: (panelId: number) => void;
}

const StoryboardDocument: React.FC<StoryboardDocumentProps> = ({ pages, isGenerating, onEdit }) => {
  if (pages.length === 0 && !isGenerating) {
    return (
      <div className="text-center py-16 px-4 bg-slate-800 rounded-lg">
        <h2 className="text-2xl font-semibold text-slate-400">Your Storyboard Awaits</h2>
        <p className="text-slate-500 mt-2">Describe your scene or paste your script above to generate a full storyboard document.</p>
      </div>
    );
  }

  if (pages.length === 0 && isGenerating) {
      return (
        <div className="text-center py-16 px-4 bg-slate-800 rounded-lg">
            <h2 className="text-2xl font-semibold text-slate-400">Generating your document...</h2>
            <p className="text-slate-500 mt-2">The AI is analyzing the script and creating the panels. Please wait.</p>
        </div>
      )
  }

  return (
    <div className="space-y-8">
      {pages.map((pagePanels, index) => (
        <A4Page
          key={index}
          pageNumber={index + 1}
          totalPages={pages.length}
          panels={pagePanels}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default StoryboardDocument;
