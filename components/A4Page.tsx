import React from 'react';
import type { StoryboardPanelData } from '../types';
import StoryboardPanel from './StoryboardPanel';

interface A4PageProps {
  pageNumber: number;
  totalPages: number;
  panels: StoryboardPanelData[];
  onEdit: (panelId: number) => void;
}

const A4Page: React.FC<A4PageProps> = ({ pageNumber, totalPages, panels, onEdit }) => {
  return (
    <div className="a4-page bg-white p-8 rounded-lg shadow-2xl flex flex-col print:shadow-none">
      {/* Page Header */}
      <header className="flex justify-between items-center border-b border-gray-300 pb-2 mb-4 text-gray-600">
        <h2 className="font-bold text-sm">Project: AI Generated Storyboard</h2>
        <p className="text-sm">Scene: 1</p>
      </header>

      {/* Panels Grid */}
      <main className="flex-grow grid grid-cols-2 grid-rows-3 gap-4">
         {panels.map((panel) => (
          <StoryboardPanel key={panel.id} panel={panel} onEdit={onEdit} />
        ))}
      </main>

      {/* Page Footer */}
      <footer className="text-center border-t border-gray-300 pt-2 mt-4 text-gray-500 text-sm">
        Page {pageNumber} of {totalPages}
      </footer>
    </div>
  );
};

export default A4Page;
