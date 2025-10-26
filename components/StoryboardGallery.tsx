
import React from 'react';
import StoryboardPanel from './StoryboardPanel';
import type { StoryboardPanelData } from '../types';

interface StoryboardGalleryProps {
  panels: StoryboardPanelData[];
  isLoading: boolean;
}

const LoadingSkeleton: React.FC = () => (
    <div className="bg-slate-800 border border-slate-700 rounded-lg shadow-lg animate-pulse">
        <div className="w-full bg-slate-700 aspect-video"></div>
    </div>
);

const StoryboardGallery: React.FC<StoryboardGalleryProps> = ({ panels, isLoading }) => {
  if (panels.length === 0 && !isLoading) {
    return (
      <div className="text-center py-16 px-4">
        <h2 className="text-2xl font-semibold text-slate-400">Your Storyboard Awaits</h2>
        <p className="text-slate-500 mt-2">Describe your first scene above to generate a panel and begin your visual story.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {panels.map((panel) => (
        <StoryboardPanel key={panel.id} panel={panel} />
      ))}
      {isLoading && <LoadingSkeleton />}
    </div>
  );
};

export default StoryboardGallery;
