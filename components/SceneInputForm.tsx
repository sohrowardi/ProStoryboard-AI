import React, { useState } from 'react';

interface SceneInputFormProps {
  onSubmit: (prompt: string) => void;
  isLoading: boolean;
  loadingMessage: string;
  selectedStyle: string;
  onStyleChange: (style: string) => void;
  styles: Record<string, string>;
}

const LoadingSpinner: React.FC = () => (
  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

const SceneInputForm: React.FC<SceneInputFormProps> = ({ onSubmit, isLoading, loadingMessage, selectedStyle, onStyleChange, styles }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onSubmit(prompt.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="flex flex-col gap-4 bg-slate-800 p-4 rounded-lg shadow-lg">
        <div>
          <label htmlFor="scene-description" className="text-lg font-semibold text-slate-300">
            Scene Description or Script
          </label>
          <textarea
            id="scene-description"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., INT. DETECTIVE'S OFFICE - NIGHT. Rain streaks down the window. DETECTIVE MILES stares at a cold case file. A single lamp illuminates his weary face."
            className="w-full p-3 mt-2 bg-slate-700 text-slate-100 rounded-md border border-slate-600 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 resize-none h-48"
            disabled={isLoading}
          />
        </div>

        <div>
            <label htmlFor="art-style" className="text-lg font-semibold text-slate-300">
                Art Style
            </label>
            <select
                id="art-style"
                value={selectedStyle}
                onChange={(e) => onStyleChange(e.target.value)}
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

        <button
          type="submit"
          disabled={isLoading || !prompt.trim()}
          className="flex items-center justify-center w-full bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-md transition duration-200 shadow-md"
        >
          {isLoading ? <><LoadingSpinner /> {loadingMessage || 'Generating...'}</> : 'Generate Storyboard'}
        </button>
      </div>
    </form>
  );
};

export default SceneInputForm;
