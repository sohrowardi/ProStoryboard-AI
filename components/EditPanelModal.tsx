import React, { useState, useEffect } from 'react';
import type { StoryboardPanelData } from '../types';

interface EditPanelModalProps {
  panel: StoryboardPanelData;
  styles: Record<string, string>;
  onUpdate: (prompt: string, styleKey: string) => void;
  onClose: () => void;
  isLoading: boolean;
}

const LoadingSpinner: React.FC = () => (
  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);


const EditPanelModal: React.FC<EditPanelModalProps> = ({ panel, styles, onUpdate, onClose, isLoading }) => {
  const [prompt, setPrompt] = useState(panel.prompt);
  // Find the key corresponding to the panel's style name
  const findStyleKey = (styleName: string) => Object.keys(styles).find(key => styles[key] === styleName) || '';
  const [selectedStyle, setSelectedStyle] = useState(findStyleKey(panel.styleName));

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onUpdate(prompt.trim(), selectedStyle);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl mx-auto transform transition-all"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <div className="flex justify-between items-center p-4 border-b border-slate-700">
            <h2 className="text-xl font-semibold text-slate-200">Edit Panel</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition">
                <span className="sr-only">Close</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 flex flex-col gap-6">
              <div>
                <label htmlFor="scene-description-edit" className="text-lg font-semibold text-slate-300">
                  Scene Description
                </label>
                <textarea
                  id="scene-description-edit"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full p-3 mt-2 bg-slate-700 text-slate-100 rounded-md border border-slate-600 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 resize-none h-36"
                  disabled={isLoading}
                />
              </div>
              <div>
                  <label htmlFor="art-style-edit" className="text-lg font-semibold text-slate-300">
                      Art Style
                  </label>
                  <select
                      id="art-style-edit"
                      value={selectedStyle}
                      onChange={(e) => setSelectedStyle(e.target.value)}
                      disabled={isLoading}
                      className="w-full p-3 mt-2 bg-slate-700 text-slate-100 rounded-md border border-slate-600 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 appearance-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                        backgroundPosition: 'right 0.5rem center',
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: '1.5em 1.5em',
                        paddingRight: '2.5rem',
                      }}
                  >
                      {Object.entries(styles).map(([styleKey, styleName]) => (
                          <option key={styleKey} value={styleKey}>
                              {styleName}
                          </option>
                      ))}
                  </select>
              </div>
          </div>
          <div className="p-4 bg-slate-900/50 border-t border-slate-700 flex justify-end gap-3 rounded-b-lg">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="bg-slate-600 hover:bg-slate-700 disabled:bg-slate-500 text-white font-bold py-2 px-4 rounded-md transition duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || !prompt.trim()}
              className="flex items-center justify-center bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-md transition duration-200 shadow-md"
            >
              {isLoading ? <><LoadingSpinner /> Regenerating...</> : 'Regenerate'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPanelModal;
