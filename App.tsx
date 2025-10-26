import React, { useState } from 'react';
import SceneInputForm from './components/SceneInputForm';
import ErrorNotification from './components/ErrorNotification';
import EditPanelModal from './components/EditPanelModal';
import { generateStoryboardPanel, breakdownScriptIntoPanels } from './services/geminiService';
import type { StoryboardPanelData } from './types';
import StoryboardDocument from './components/StoryboardDocument';

const ART_STYLES: Record<string, string> = {
  cinematic: 'Cinematic',
  anime: 'Anime',
  comic: 'Comic Book',
  fantasy: 'Fantasy Art',
  noir: 'Film Noir',
  '3d': '3D Render',
  pencil: 'Pencil Sketch',
  watercolor: 'Watercolor',
  pixel: 'Pixel Art',
  impressionism: 'Impressionism',
  steampunk: 'Steampunk',
  cyberpunk: 'Cyberpunk',
  ukiyo: 'Ukiyo-e',
  minimalist: 'Minimalist Line Art',
};

const PANELS_PER_PAGE = 6;

// Utility to chunk an array into pages
function chunkArray<T>(array: T[], size: number): T[][] {
  const chunkedArr: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunkedArr.push(array.slice(i, i + size));
  }
  return chunkedArr;
}

function App() {
  const [pages, setPages] = useState<StoryboardPanelData[][]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<string>('cinematic');
  const [editingPanelId, setEditingPanelId] = useState<number | null>(null);

  const handleGenerateStoryboard = async (script: string) => {
    setIsGenerating(true);
    setError(null);
    setPages([]);
    
    try {
      setLoadingMessage('Analyzing your scene...');
      const shots = await breakdownScriptIntoPanels(script);

      if (shots.length === 0) {
        throw new Error("The AI could not identify any shots in your script. Try being more descriptive.");
      }

      const generatedPanels: StoryboardPanelData[] = [];
      for (let i = 0; i < shots.length; i++) {
        const shot = shots[i];
        setLoadingMessage(`Generating panel ${i + 1} of ${shots.length}...`);
        
        const styleName = ART_STYLES[selectedStyle];
        const imageUrl = await generateStoryboardPanel(shot.description, styleName);
        
        const newPanel: StoryboardPanelData = {
          id: Date.now() + i,
          imageUrl: imageUrl,
          prompt: shot.description,
          styleName: styleName,
          shotNumber: shot.shotNumber,
          shotType: shot.shotType,
          action: shot.action,
          dialogue: shot.dialogue,
        };

        generatedPanels.push(newPanel);
        // Update pages progressively
        setPages(chunkArray(generatedPanels, PANELS_PER_PAGE));
      }

    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
      console.error(err);
    } finally {
      setIsGenerating(false);
      setLoadingMessage('');
    }
  };

  const handleUpdatePanel = async (prompt: string, styleKey: string) => {
    if (!editingPanelId) return;

    setIsEditing(true);
    setLoadingMessage('Regenerating panel...');
    setError(null);

    const panelToUpdateInfo = findPanel(editingPanelId);
    if (!panelToUpdateInfo) {
        setError('Could not find panel to update.');
        setIsEditing(false);
        setLoadingMessage('');
        return;
    }

    try {
      const styleName = ART_STYLES[styleKey];
      const imageUrl = await generateStoryboardPanel(prompt, styleName);
      
      const updatedPanel: StoryboardPanelData = {
        ...panelToUpdateInfo.panel,
        imageUrl: imageUrl,
        prompt: prompt,
        styleName: styleName,
      };

      const newPages = [...pages];
      newPages[panelToUpdateInfo.pageIndex][panelToUpdateInfo.panelIndex] = updatedPanel;
      setPages(newPages);
      setEditingPanelId(null); // Close modal on success

    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
      console.error(err);
    } finally {
      setIsEditing(false);
      setLoadingMessage('');
    }
  };

  const findPanel = (panelId: number): { panel: StoryboardPanelData; pageIndex: number; panelIndex: number } | null => {
    for (let pageIndex = 0; pageIndex < pages.length; pageIndex++) {
      const page = pages[pageIndex];
      for (let panelIndex = 0; panelIndex < page.length; panelIndex++) {
        const panel = page[panelIndex];
        if (panel.id === panelId) {
          return { panel, pageIndex, panelIndex };
        }
      }
    }
    return null;
  };
  
  const handlePrint = () => {
      window.print();
  }

  const panelToEdit = editingPanelId ? findPanel(editingPanelId)?.panel : null;

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 font-sans print:bg-white">
      <main className="container mx-auto px-4 py-8">
        <header className="text-center mb-10 print:hidden">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500">
            AI Storyboard Generator
          </h1>
          <p className="text-slate-400 mt-3 text-lg">
            From script to screen. Generate professional, multi-panel storyboard documents in seconds.
          </p>
        </header>

        <section className="mb-10 print:hidden">
          <SceneInputForm 
            onSubmit={handleGenerateStoryboard} 
            isLoading={isGenerating}
            loadingMessage={loadingMessage}
            selectedStyle={selectedStyle}
            onStyleChange={setSelectedStyle}
            styles={ART_STYLES}
          />
        </section>
        
        {pages.length > 0 && (
          <div className="text-center mb-6 print:hidden">
            <button
              onClick={handlePrint}
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-6 rounded-md transition duration-200"
            >
              Print Storyboard
            </button>
          </div>
        )}

        <section>
          <StoryboardDocument
            pages={pages} 
            isGenerating={isGenerating}
            onEdit={setEditingPanelId}
          />
        </section>
      </main>
      <ErrorNotification message={error} onClear={() => setError(null)} />
      {panelToEdit && (
        <EditPanelModal
          panel={panelToEdit}
          styles={ART_STYLES}
          onUpdate={handleUpdatePanel}
          onClose={() => setEditingPanelId(null)}
          isLoading={isEditing}
        />
      )}
    </div>
  );
}

export default App;
